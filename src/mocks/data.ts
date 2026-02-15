import { faker } from "@faker-js/faker";

export const leads = Array.from({ length: 10000 }).map((_, i) => ({
  id: String(i + 1),
  name: faker.person.fullName(),
  company: faker.company.name(),
  status: faker.helpers.arrayElement(["New", "Qualified", "Won", "Lost"]),
  owner: faker.person.fullName(),
  createdAt: faker.date.past().toISOString(),
  lastActivity: faker.date.recent().toISOString(),
  email: faker.internet.email(),
  phone: faker.phone.number(),
  value: Number(faker.finance.amount({ min: 1000, max: 50000, dec: 0 })),
}));
