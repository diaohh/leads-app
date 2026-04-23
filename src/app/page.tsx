import { Container } from "@mantine/core";
import { LeadsPage } from "@/features/leads/components/LeadsPage";

export default function Home() {
  return (
    <Container size="xl" py="xl">
      <LeadsPage />
    </Container>
  );
}
