export type Customer = {
  name: string;
  email: string;
};

const customers = {
  // Required checkout fields only. The email uses the reserved example.com domain.
  valid: { name: "Test Customer", email: "test.customer@example.com" },
} satisfies Record<string, Customer>;

export default customers;
