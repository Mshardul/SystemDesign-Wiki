---
title: Load Balancer
slug: load-balancer
group: Traffic & Edge
description:
  Distributes incoming network traffic across multiple servers to ensure no
  single server bears too much demand.
priority: P0
prerequisites:
  - dns
tags:
  - traffic-management
  - high-availability
  - scalability
  - fault-tolerance
tools:
  - nginx
  - haproxy
  - aws-alb
  - cloudflare
---

## What Is a Load Balancer?

A **Load Balancer** is a networking device or software that distributes incoming
application traffic across multiple servers (often called a server pool or
backend fleet). Its primary purpose is to ensure that no single server becomes a
bottleneck, thereby improving application availability, responsiveness, and
fault tolerance.

Think of it as a **traffic cop** at a busy intersection—directing vehicles
(requests) to different roads (servers) to prevent congestion and ensure smooth
flow.

```mermaid
graph LR
    A[Clients] --> B[Load Balancer]
    B --> C[Server 1]
    B --> D[Server 2]
    B --> E[Server 3]
    C --> F[Database]
    D --> F
    E --> F
```

---

## Why Do We Need Load Balancers?

### The Problem: Single Server Limitations

| Limitation                  | Impact                                          |
| --------------------------- | ----------------------------------------------- |
| **Finite Resources**        | CPU, memory, network bandwidth are limited      |
| **Single Point of Failure** | Server crash = application downtime             |
| **Geographic Latency**      | Users far from server experience slow responses |
| **Maintenance Downtime**    | Updates require taking server offline           |

### The Solution: Load Balancer Benefits

| Benefit                 | Description                                                          |
| ----------------------- | -------------------------------------------------------------------- |
| **High Availability**   | If one server fails, traffic routes to healthy servers               |
| **Scalability**         | Add/remove servers based on demand without downtime                  |
| **Performance**         | Distributes load to prevent any single server from being overwhelmed |
| **Flexibility**         | Perform maintenance on individual servers without affecting users    |
| **SSL Termination**     | Offload encryption/decryption from backend servers                   |
| **Session Persistence** | Route returning users to the same server when needed                 |

---

## How Load Balancers Work

### Basic Architecture

```mermaid
sequenceDiagram
    participant Client
    participant LB as Load Balancer
    participant S1 as Server 1
    participant S2 as Server 2
    participant S3 as Server 3

    Client->>LB: HTTP Request
    LB->>LB: Select Server (Algorithm)
    LB->>S1: Forward Request
    S1->>LB: Response
    LB->>Client: Response
```

### Request Flow

1. **Client sends request** to the application's public endpoint (DNS points to
   load balancer)
2. **Load balancer receives request** and evaluates health of backend servers
3. **Load balancing algorithm** selects the optimal server
4. **Request forwarded** to selected backend server
5. **Server processes request** and returns response to load balancer
6. **Load balancer sends response** back to the client

---

## Load Balancing Algorithms

### 1. Round Robin

**How it works:** Distributes requests sequentially across all servers in a
circular fashion.

```mermaid
graph LR
    A[Request 1] --> B[Server 1]
    C[Request 2] --> D[Server 2]
    E[Request 3] --> F[Server 3]
    G[Request 4] --> B
```

| Pros                     | Cons                                       |
| ------------------------ | ------------------------------------------ |
| Simple to implement      | Ignores server capacity                    |
| No state required        | Doesn't account for current load           |
| Predictable distribution | Slow servers get same traffic as fast ones |

**Best for:** Homogeneous server pools with similar capacity and performance.

---

### 2. Weighted Round Robin

**How it works:** Like Round Robin, but servers with higher capacity get more
requests based on assigned weights.

| Server   | Weight | Requests per Cycle |
| -------- | ------ | ------------------ |
| Server 1 | 5      | 5 requests         |
| Server 2 | 3      | 3 requests         |
| Server 3 | 2      | 2 requests         |

**Best for:** Heterogeneous server pools with varying capacities.

---

### 3. Least Connections

**How it works:** Routes new requests to the server with the fewest active
connections.

```mermaid
graph TD
    A[New Request] --> B{Load Balancer}
    B -->|Server 1: 50 connections| C[Skip]
    B -->|Server 2: 10 connections| D[Select]
    B -->|Server 3: 30 connections| C
```

| Pros                              | Cons                                 |
| --------------------------------- | ------------------------------------ |
| Accounts for current load         | Requires connection tracking         |
| Better for long-lived connections | More complex than Round Robin        |
| Adapts to server performance      | May not account for CPU/memory usage |

**Best for:** Applications with varying request durations (e.g., WebSockets,
long-polling).

---

### 4. IP Hash

**How it works:** Uses client IP address to determine which server receives the
request. Same IP always routes to same server.

**Formula:** `server_index = hash(client_ip) % server_count`

| Pros                                | Cons                               |
| ----------------------------------- | ---------------------------------- |
| Session persistence without cookies | Uneven distribution if IPs cluster |
| Simple implementation               | Server changes cause session loss  |
| Good for stateful applications      | Not suitable for NAT environments  |

**Best for:** Applications requiring session affinity without sticky session
cookies.

---

### 5. Least Response Time

**How it works:** Routes requests to the server with the fastest average
response time.

| Pros                             | Cons                            |
| -------------------------------- | ------------------------------- |
| Optimizes for user experience    | Requires response time tracking |
| Adapts to server health          | More overhead for monitoring    |
| Self-correcting for slow servers | May cause oscillation           |

**Best for:** Performance-critical applications where latency matters.

---

## Health Checks

Load balancers continuously monitor backend server health to avoid routing
traffic to failed servers.

### Health Check Types

| Type              | Description                           | Example                          |
| ----------------- | ------------------------------------- | -------------------------------- |
| **HTTP/HTTPS**    | Sends HTTP request to health endpoint | `GET /health` expecting `200 OK` |
| **TCP**           | Attempts TCP connection to port       | Connect to port 8080             |
| **ICMP (Ping)**   | Sends ping to server                  | Ping server IP                   |
| **Custom Script** | Runs custom health validation         | Check database connectivity      |

### Health Check Configuration

```yaml
health_check:
  path: /health
  interval: 30s # Check every 30 seconds
  timeout: 5s # Fail if no response in 5s
  healthy_threshold: 2 # Mark healthy after 2 successful checks
  unhealthy_threshold: 3 # Mark unhealthy after 3 failed checks
```

### Health Check Flow

```mermaid
stateDiagram-v2
    [*] --> Healthy
    Healthy --> Unhealthy: 3 Failed Checks
    Unhealthy --> Healthy: 2 Successful Checks
    Unhealthy --> [*]: Remove from Pool
```

---

## Session Persistence (Sticky Sessions)

### The Problem

Stateful applications need to route returning users to the same server that
holds their session data.

```mermaid
sequenceDiagram
    participant User
    participant LB as Load Balancer
    participant S1 as Server 1
    participant S2 as Server 2

    User->>LB: Request 1 (Login)
    LB->>S1: Route to Server 1
    S1->>S1: Create Session
    S1->>User: Session Cookie

    User->>LB: Request 2 (Authenticated)
    LB->>S1: Route to Server 1 (Sticky)
    S1->>User: Response
```

### Implementation Methods

| Method             | How It Works                  | Pros                            | Cons                            |
| ------------------ | ----------------------------- | ------------------------------- | ------------------------------- |
| **Cookie-based**   | LB sets cookie with server ID | Flexible, works across networks | Requires cookie support         |
| **IP-based**       | Routes based on client IP     | No client changes needed        | NAT issues, uneven distribution |
| **SSL Session ID** | Uses SSL session identifier   | Secure, automatic               | Only for HTTPS                  |

### When NOT to Use Sticky Sessions

- Stateless applications (prefer horizontal scaling)
- When session data can be externalized (Redis, database)
- When server failures should not affect user sessions

---

## SSL/TLS Termination

### What Is SSL Termination?

The load balancer decrypts incoming HTTPS traffic and forwards unencrypted HTTP
to backend servers.

```mermaid
graph LR
    A[Client] -->|HTTPS| B[Load Balancer]
    B -->|HTTP| C[Backend Servers]
    B -->|Decrypt| D[SSL Certificate]
```

### Benefits

| Benefit                                | Description                                         |
| -------------------------------------- | --------------------------------------------------- |
| **Reduced Server Load**                | Backend servers don't handle encryption overhead    |
| **Centralized Certificate Management** | Manage SSL certs in one place                       |
| **Improved Performance**               | Load balancers often have hardware SSL acceleration |
| **Simplified Backend**                 | Backend servers only need HTTP configuration        |

### Trade-offs

| Concern                                    | Mitigation                             |
| ------------------------------------------ | -------------------------------------- |
| Traffic unencrypted between LB and backend | Use VPC/private network                |
| Single point of certificate failure        | Use multiple LBs with cert replication |
| Compliance requirements                    | Use end-to-end encryption if required  |

---

## Types of Load Balancers

### 1. Hardware Load Balancers

**Examples:** F5 BIG-IP, Citrix ADC, A10 Networks

| Pros                                  | Cons                            |
| ------------------------------------- | ------------------------------- |
| High performance (dedicated hardware) | Expensive (capital expenditure) |
| Advanced features out of the box      | Limited scalability             |
| Dedicated support                     | Requires physical data center   |

**Best for:** Enterprise on-premises deployments with strict compliance
requirements.

---

### 2. Software Load Balancers

**Examples:** NGINX, HAProxy, Traefik, Envoy

| Pros                                   | Cons                                       |
| -------------------------------------- | ------------------------------------------ |
| Cost-effective (open source available) | Requires server resources                  |
| Highly configurable                    | Requires operational expertise             |
| Scalable (run on any server)           | Performance depends on underlying hardware |

**Best for:** Most modern applications, cloud-native deployments.

---

### 3. Cloud Load Balancers (Managed)

**Examples:** AWS ALB/NLB, Google Cloud Load Balancing, Azure Load Balancer

| Pros                                   | Cons                            |
| -------------------------------------- | ------------------------------- |
| Fully managed (no operations overhead) | Vendor lock-in                  |
| Auto-scaling built-in                  | Ongoing operational cost        |
| Global distribution available          | Less control over configuration |
| Pay-as-you-go pricing                  | Can become expensive at scale   |

**Best for:** Cloud-native applications, teams wanting to minimize operations.

---

## Load Balancer Deployment Patterns

### 1. Single Load Balancer

```mermaid
graph LR
    A[Internet] --> B[Load Balancer]
    B --> C[Server Pool]
```

**Risk:** Single point of failure. **Not recommended for production.**

---

### 2. Active-Passive (High Availability)

```mermaid
graph LR
    A[Internet] --> B[Primary LB]
    A --> C[Secondary LB]
    C -.->|Standby| B
    B --> D[Server Pool]
```

**How it works:** Secondary LB takes over if primary fails (via health check +
failover).

---

### 3. Active-Active (High Availability + Scale)

```mermaid
graph LR
    A[Internet] --> B[DNS Round Robin]
    B --> C[LB 1]
    B --> D[LB 2]
    B --> E[LB 3]
    C --> F[Server Pool 1]
    D --> G[Server Pool 2]
    E --> H[Server Pool 3]
```

**How it works:** Multiple load balancers handle traffic simultaneously. DNS
distributes across LBs.

---

### 4. Multi-Region Load Balancing

```mermaid
graph LR
    A[Global DNS] --> B[US-East LB]
    A --> C[EU-West LB]
    A --> D[AP-South LB]
    B --> E[US Servers]
    C --> F[EU Servers]
    D --> G[AP Servers]
```

**How it works:** Route users to nearest geographic region for lowest latency.

---

## Common Load Balancer Configurations

### NGINX Configuration Example

```nginx
upstream backend {
    least_conn;
    server 10.0.1.1:8080 weight=5;
    server 10.0.1.2:8080 weight=3;
    server 10.0.1.3:8080 weight=2;
    keepalive 32;
}

server {
    listen 80;
    listen 443 ssl;

    ssl_certificate /etc/nginx/ssl/cert.pem;
    ssl_certificate_key /etc/nginx/ssl/key.pem;

    location / {
        proxy_pass http://backend;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_connect_timeout 5s;
        proxy_read_timeout 30s;
    }

    location /health {
        access_log off;
        return 200 "healthy\n";
    }
}
```

---

### HAProxy Configuration Example

```haproxy
global
    log stdout format raw local0
    maxconn 4096

defaults
    log     global
    mode    http
    option  httplog
    timeout connect 5s
    timeout client  30s
    timeout server  30s

frontend http_front
    bind *:80
    default_backend app_servers

backend app_servers
    balance leastconn
    option httpchk GET /health
    http-check expect status 200
    server server1 10.0.1.1:8080 check weight 5
    server server2 10.0.1.2:8080 check weight 3
    server server3 10.0.1.3:8080 check weight 2
```

---

## Failure Modes and Recovery

### Common Failure Scenarios

| Failure                    | Impact            | Recovery                       |
| -------------------------- | ----------------- | ------------------------------ |
| **Load Balancer Crash**    | All traffic stops | Failover to secondary LB       |
| **Backend Server Failure** | Reduced capacity  | Health check removes from pool |
| **Network Partition**      | Partial outage    | Multi-region failover          |
| **SSL Certificate Expiry** | HTTPS breaks      | Monitoring + auto-renewal      |
| **Configuration Error**    | Routing failures  | Rollback to previous config    |

### Recovery Strategies

```mermaid
graph TD
    A[Failure Detected] --> B{Failure Type}
    B -->|LB Failure| C[Activate Secondary LB]
    B -->|Server Failure| D[Remove from Pool]
    B -->|Region Failure| E[DNS Failover]
    C --> F[Alert Team]
    D --> F
    E --> F
    F --> G[Post-Mortem Analysis]
```

---

## Scalability Considerations

### Horizontal Scaling

Add more backend servers behind the load balancer:

```mermaid
graph LR
    subgraph Before
        A[LB] --> B[3 Servers]
    end
    subgraph After
        C[LB] --> D[10 Servers]
    end
```

**Benefits:**

- Linear capacity increase
- No downtime during scaling
- Cost-effective (commodity hardware)

---

### Vertical Scaling

Upgrade existing server capacity (CPU, memory):

| When to Use                  | When to Avoid                       |
| ---------------------------- | ----------------------------------- |
| Database servers (stateful)  | Web/application servers             |
| Legacy applications          | Cloud-native applications           |
| License-constrained software | When horizontal scaling is possible |

---

### Auto-Scaling

```mermaid
sequenceDiagram
    participant M as Metrics
    participant AS as Auto-Scaler
    participant LB as Load Balancer
    participant S as Servers

    M->>AS: CPU > 80% for 5min
    AS->>S: Launch New Server
    S->>LB: Register Server
    LB->>S: Start Sending Traffic
```

**Key Metrics for Auto-Scaling:**

- CPU utilization
- Memory usage
- Request count per second
- Response time (p95, p99)
- Queue depth

---

## Security Considerations

### Load Balancer as Security Layer

| Security Feature        | Description                        |
| ----------------------- | ---------------------------------- |
| **DDoS Protection**     | Absorb and filter attack traffic   |
| **WAF Integration**     | Web Application Firewall rules     |
| **Rate Limiting**       | Prevent abuse per IP/user          |
| **SSL/TLS Termination** | Centralized certificate management |
| **IP Whitelisting**     | Restrict access to known IPs       |
| **Request Filtering**   | Block malicious patterns           |

### Security Best Practices

1. **Keep load balancer software updated** (security patches)
2. **Use private networks** for backend communication
3. **Enable access logging** for audit trails
4. **Implement rate limiting** to prevent abuse
5. **Use mutual TLS** for backend communication (if sensitive)
6. **Regular security audits** of load balancer configuration

---

## Monitoring and Observability

### Key Metrics to Track

| Metric                     | Description           | Alert Threshold   |
| -------------------------- | --------------------- | ----------------- |
| **Request Rate**           | Requests per second   | Sudden spike/drop |
| **Response Time**          | p50, p95, p99 latency | p99 > 500ms       |
| **Error Rate**             | 4xx, 5xx responses    | > 1% error rate   |
| **Active Connections**     | Current connections   | Near max capacity |
| **Health Check Failures**  | Failed backend checks | > 2 consecutive   |
| **SSL Certificate Expiry** | Days until expiration | < 30 days         |

### Monitoring Architecture

```mermaid
graph LR
    A[Load Balancer] --> B[Metrics Exporter]
    B --> C[Prometheus]
    C --> D[Grafana Dashboard]
    D --> E[Alerts]
    A --> F[Access Logs]
    F --> G[ELK Stack]
    G --> H[Log Analysis]
```

---

## Trade-offs and Decision Framework

### When to Use a Load Balancer

| Scenario                   | Recommendation         |
| -------------------------- | ---------------------- |
| Multiple backend servers   | Required               |
| High availability needed   | Required               |
| Single server application  | Not needed             |
| Static website (S3/CDN)    | Use CDN instead        |
| Microservices architecture | Required (per service) |

### Load Balancer Selection Criteria

| Factor                      | Questions to Ask                     |
| --------------------------- | ------------------------------------ |
| **Traffic Volume**          | How many requests per second?        |
| **Latency Requirements**    | What's the acceptable response time? |
| **Budget**                  | CapEx (hardware) vs OpEx (cloud)?    |
| **Team Expertise**          | Can you manage software LBs?         |
| **Compliance**              | Any regulatory requirements?         |
| **Geographic Distribution** | Single region or multi-region?       |

---

## Real-World Examples

### Example 1: E-Commerce Platform

```mermaid
graph LR
    A[Users] --> B[Cloudflare CDN]
    B --> C[AWS ALB]
    C --> D[Auto-Scaling Group]
    D --> E[RDS Database]
    C --> F[ElastiCache]
```

**Requirements:**

- Handle 10,000 requests/second during peak
- 99.99% availability
- Sub-200ms response time

**Solution:**

- AWS Application Load Balancer with auto-scaling
- Health checks every 10 seconds
- Sticky sessions for shopping cart

---

### Example 2: SaaS Application

```mermaid
graph LR
    A[Global Users] --> B[Route53 DNS]
    B --> C[US-East ALB]
    B --> D[EU-West ALB]
    B --> E[AP-South ALB]
    C --> F[US Servers]
    D --> G[EU Servers]
    E --> H[AP Servers]
```

**Requirements:**

- Global user base
- Data residency compliance (GDPR)
- Low latency for all regions

**Solution:**

- Multi-region load balancing with Route53 latency-based routing
- Regional load balancers for failover
- Cross-region replication for disaster recovery

---

## Interview Discussion Points

### Common Interview Questions

1. **"How would you design a load balancer from scratch?"**

   - Discuss algorithm selection, health checks, connection handling

2. **"What happens when a backend server fails?"**

   - Health check detection, connection draining, failover

3. **"How do you handle sticky sessions at scale?"**

   - Cookie-based vs IP-based, external session stores

4. **"When would you choose L4 vs L7 load balancing?"**

   - Performance vs flexibility trade-offs

5. **"How do you secure a load balancer?"**
   - DDoS protection, WAF, rate limiting, SSL/TLS

### Key Concepts to Demonstrate

| Concept                     | Why It Matters                         |
| --------------------------- | -------------------------------------- |
| **Health Checks**           | Shows understanding of fault tolerance |
| **Algorithm Selection**     | Demonstrates trade-off analysis        |
| **Session Management**      | Indicates real-world experience        |
| **Scaling Strategies**      | Shows system design thinking           |
| **Security Considerations** | Demonstrates production awareness      |

---

## Summary

| Aspect                  | Key Takeaway                                                             |
| ----------------------- | ------------------------------------------------------------------------ |
| **Purpose**             | Distribute traffic across servers for availability and scalability       |
| **Algorithms**          | Choose based on application needs (Round Robin, Least Connections, etc.) |
| **Health Checks**       | Critical for fault tolerance and automatic recovery                      |
| **SSL Termination**     | Offload encryption overhead from backend servers                         |
| **Session Persistence** | Use when stateful, avoid when possible                                   |
| **Deployment**          | Active-active for production, multi-region for global apps               |
| **Monitoring**          | Track latency, errors, and connection counts                             |
| **Security**            | DDoS protection, WAF, rate limiting at LB layer                          |

---

## Related Components

| Component                     | Relationship                               |
| ----------------------------- | ------------------------------------------ |
| [DNS](/dns)                   | Routes traffic to load balancer            |
| [CDN](/cdn)                   | Caches content at edge, reduces LB load    |
| [API Gateway](/api-gateway)   | L7 load balancing with additional features |
| [Service Mesh](/service-mesh) | Internal service-to-service load balancing |
| [Auto-Scaling](/auto-scaling) | Dynamically adjusts backend capacity       |

---

## References

- NGINX Load Balancing: https://nginx.org/en/docs/http/load_balancing.html
- HAProxy Documentation: https://www.haproxy.org/documentation/
- AWS Elastic Load Balancing: https://aws.amazon.com/elasticloadbalancing/
- Google Cloud Load Balancing: https://cloud.google.com/load-balancing
