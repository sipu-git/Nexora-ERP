export const typeDefs = /* GraphQL */ `
  type HealthStatus {
    status: String!
    service: String!
    timestamp: String!
  }

  type Query {
    """Process liveness. Does not depend on database availability."""
    health: HealthStatus!

    """Database readiness. Does not expose connection or query details."""
    readiness: HealthStatus!
  }
`
