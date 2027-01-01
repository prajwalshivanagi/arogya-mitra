import "dotenv/config";
import { PrismaClient } from "@prisma/client";

// Gadag district ASHA/ANM directory from the Gadag District Health Resource
// Pack. These 200 records are SAMPLE records. The phone numbers are
// non-dialable placeholders (+91 00000 00001 to +91 00000 00200), not real
// contact numbers. Replace them only with verified, consented official data.
// Run with: npm run db:seed   (inside server/)

const prisma = new PrismaClient();

const FIRST_NAMES = [
  "Savita", "Renuka", "Geeta", "Manjula", "Shobha", "Laxmi", "Parvati", "Anita", "Sumangala", "Kavita",
  "Jyoti", "Shaila", "Usha", "Nirmala", "Asha", "Meena", "Radha", "Sangeeta", "Vijaya", "Basamma",
  "Chandrakala", "Pushpa", "Jayashree", "Sujata", "Gangamma", "Neelamma", "Roopa", "Sunita", "Prema", "Bhagyashree",
];

const SURNAMES = ["Patil", "Hugar", "Kuri", "Maddi", "Katti", "Goudar", "Bandi"];
// Patil is records 1-30, then 30 records for each other surname, and Bandi
// covers records 181-200.

const VILLAGES = [
  "Gadag", "Mundargi", "Nargund", "Ron", "Shirahatti", "Lakshmeshwar", "Gajendragad", "Betageri", "Dambal", "Banahatti",
  "Belavanaki", "Balaganur", "Surasettikoppa", "Kalakaleshwara", "Hulkoti", "Hammigi", "Bannur", "Abbigeri", "Magadi", "Balehosur",
  "Rajur", "Lakkundi", "Singatalur", "Konnur", "Gajendragad", "Surkod", "Gojanur", "Naregal", "Kurtakoti", "Korlahalli",
];

const TALUKS = ["Gadag", "Mundargi", "Nargund", "Ron", "Shirahatti", "Lakshmeshwar", "Gajendragad"];
const PINS = ["582101", "582118", "582207", "582209", "582120", "582116", "582114"];

function surnameFor(record: number): string {
  if (record <= 30) return SURNAMES[0];
  return SURNAMES[Math.min(SURNAMES.length - 1, 1 + Math.floor((record - 31) / 30))];
}

const workers = Array.from({ length: 200 }, (_, i) => {
  const record = i + 1;
  const idx = i % 7;
  return {
    recordId: `TEST-ASHA-${String(record).padStart(3, "0")}`,
    name: `${FIRST_NAMES[i % FIRST_NAMES.length]} ${surnameFor(record)}`,
    phone: `+91 00000 ${String(record).padStart(5, "0")}`,
    role: record % 5 === 0 ? "ANM" : "ASHA",
    village: VILLAGES[i % VILLAGES.length],
    taluk: TALUKS[idx],
    district: "Gadag",
    pincode: PINS[idx],
  };
});

async function main() {
  const gadagCount = await prisma.ashaWorker.count({ where: { district: "Gadag" } });
  if (gadagCount > 0) {
    console.log(`ASHA worker table already has ${gadagCount} Gadag rows. Seed skipped.`);
    return;
  }

  // Remove the older 14 sample rows (phones 9000000001 to 9000000014).
  const removed = await prisma.ashaWorker.deleteMany({ where: { phone: { startsWith: "90000000" } } });
  if (removed.count > 0) {
    console.log(`Removed ${removed.count} old sample ASHA workers.`);
  }

  const data = workers.map(({ recordId: _recordId, ...worker }) => worker);
  await prisma.ashaWorker.createMany({ data });
  console.log(`Added ${data.length} Gadag sample ASHA/ANM records. Phones are placeholders, not real numbers.`);
}

main()
  .catch((error) => {
    console.error("Seed failed:", error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
