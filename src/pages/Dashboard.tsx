import { useEffect, useState } from "react";
import {
  Card,
  Stack,
  Title,
  Text,
  SimpleGrid,
  Group,
  RingProgress,
  Badge,
  Container,
} from "@mantine/core";
import { useTaffstopStore } from "../store/useTaffstopStore";
import {
  secondsSinceQuit,
  cigsAvoided,
  moneySaved,
  formatDuration,
  nextMilestone,
  reachedMilestones,
  lifeSavedMinutes,
  formatMinutes,
} from "../lib/calculations";

function StatCard({
  label,
  value,
  hint,
}: {
  label: string;
  value: string;
  hint?: string;
}) {
  return (
    <Card withBorder radius="md" p="md">
      <Text size="xs" c="dimmed" tt="uppercase" fw={600}>
        {label}
      </Text>
      <Text fz={28} fw={700} mt={4}>
        {value}
      </Text>
      {hint && (
        <Text size="xs" c="dimmed" mt={2}>
          {hint}
        </Text>
      )}
    </Card>
  );
}

export function DashboardPage() {
  const profile = useTaffstopStore((s) => s.profile);
  const logs = useTaffstopStore((s) => s.logs);
  const [, force] = useState(0);

  // Tick le compteur chaque seconde
  useEffect(() => {
    const id = setInterval(() => force((n) => n + 1), 1000);
    return () => clearInterval(id);
  }, []);

  if (!profile) return null;

  const seconds = secondsSinceQuit(profile, logs);
  const avoided = cigsAvoided(profile, logs);
  const saved = moneySaved(profile, logs);
  const lifeMin = lifeSavedMinutes(profile, logs);
  const reached = reachedMilestones(seconds);
  const next = nextMilestone(seconds);

  const progress = next
    ? Math.min(100, (seconds / next.thresholdSeconds) * 100)
    : 100;

  return (
    <Container size="lg" py="md">
      <Stack gap="lg">
        <div>
          <Title order={2}>Sans tabac depuis</Title>
          <Text fz={42} fw={800} mt={4}>
            {formatDuration(seconds)}
          </Text>
          <Group gap="xs" mt={4}>
            <Badge color="green" variant="light">
              {reached.length} jalon{reached.length > 1 ? "s" : ""} atteint
              {reached.length > 1 ? "s" : ""}
            </Badge>
          </Group>
        </div>

        <SimpleGrid cols={{ base: 1, sm: 2, md: 3 }} spacing="md">
          <StatCard
            label="Économies"
            value={`${saved.toFixed(2)} €`}
            hint={`${profile.packPrice} €/paquet`}
          />
          <StatCard
            label="Cigarettes évitées"
            value={Math.floor(avoided).toString()}
            hint={`${profile.cigsPerDay}/jour avant arrêt`}
          />
          <StatCard
            label="Vie gagnée"
            value={formatMinutes(lifeMin)}
            hint="11 min / cigarette (OMS)"
          />
        </SimpleGrid>

        {next && (
          <Card withBorder radius="md" p="lg">
            <Group justify="space-between" align="center">
              <div>
                <Text size="xs" c="dimmed" tt="uppercase" fw={600}>
                  Prochain jalon
                </Text>
                <Text fz={20} fw={700} mt={4}>
                  {next.emoji} {next.title}
                </Text>
                <Text size="sm" c="dimmed" mt={2}>
                  {next.description}
                </Text>
              </div>
              <RingProgress
                size={92}
                thickness={10}
                roundCaps
                sections={[{ value: progress, color: "teal" }]}
                label={
                  <Text ta="center" fz="sm" fw={700}>
                    {Math.floor(progress)}%
                  </Text>
                }
              />
            </Group>
          </Card>
        )}
      </Stack>
    </Container>
  );
}
