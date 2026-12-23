---
name: spring-transaction-proxy
description: "Trace Spring transactional proxy boundaries. Use when the decision depends on bean wiring, call path and rollback rules."
---

# Spring Transaction Proxy

Trace Spring transactional proxy boundaries. Start from the project’s bean wiring, call path and rollback rules. Check the installed version against its [reference](https://docs.spring.io/spring-framework/reference/core/aop/proxying.html) when behavior depends on the platform.

Follow the actual caller through the proxy and identify transaction manager and propagation. Check proxy mode and method visibility. For self invocation move the operation behind an injected boundary or use the established transaction template. Review exception handling and rollback rules before changing propagation.

## Evidence

Use a container managed bean and a failure after the first write. Observe durable state outside the test transaction. Include checked exceptions when relevant.



## Routing boundary

“Design a unique constraint for concurrent reservations” belongs to `database-engineering`. Use that specialist only when this separate outcome is requested.
