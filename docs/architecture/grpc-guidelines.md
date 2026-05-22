# gRPC Guidelines

## Use gRPC When

- Low-latency service-to-service communication is needed.
- Strong typed contracts and generated clients are valuable.
- Streaming is a requirement.

## Rules

- Version packages intentionally.
- Never reuse field numbers.
- Reserve removed fields and names.
- Define deadlines for clients.
- Map errors to canonical status codes.

## Example

```proto
syntax = "proto3";

package customers.v1;

service CustomerService {
  rpc GetCustomer(GetCustomerRequest) returns (Customer);
}

message GetCustomerRequest {
  string customer_id = 1;
}
```
