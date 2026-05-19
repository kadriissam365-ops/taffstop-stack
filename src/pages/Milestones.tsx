import {
  Card,
  Container,
  Stack,
  Title,
  Text,
  Group,
  Badge,
  Progress,
} from "@mantine/core";
import { useEffect, useState } from "react";
import { useTaffstopStore } from "../store/useTaffstopStore";
import { secondsSinceQuit } from "../lib/calculations";
import { HEALTH_MILESTONES } from "../lib/milestones";

export function MilestonesPage() {
  const profile = useTaffstopStore((s) => s.profile);
  const logs = useTaffstopStore((s) => s.logs);
  const [, force] = useState(0);

  useEffect(() => {
    const id = setInterval(() => force((n) => n + 1), 60_000);
    return () => clearInterval(id);
  }, []);

  if (!profile) return null;
  const seconds = secondsSinceQuit(profile, logs);

  return (
    <Container size="md" py="md">
      <Stack gap="md">
        <Title order={2}>Jalons santé</Title>
        <Text c="dimmed" size="sm">
          Bénéfices à l'arrêt selon l'OMS / Tabac Info Service.
        </Text>

        {HEALTH_MILESTONES.map((m) => {
          const reached = seconds >= m.thresholdSeconds;
          const progress = Math.min(100, (seconds / m.thresholdSeconds) * 100);
          return (
            <Card
              key={m.title}
              withBorder
              radius="md"
              p="md"
              style={{ opacity: reached ? 1 : 0.85 }}
            >
              <Group justify="space-between" align="flex-start">
                <Group align="flex-start" gap="md">
                  <Text fz={28}>{m.emoji}</Text>
                  <div>
                    <Text fw={700}>{m.title}</Text>
                    <Text size="sm" c="dimmed">
                      {m.description}
                    </Text>
                  </div>
                </Group>
                {reached ? (
                  <Badge color="teal" variant="filled">
                    Atteint
                  </Badge>
                ) : (
                  <Badge color="gray" variant="light">
                    En cours
                  </Badge>
                )}
              </Group>
              {!reached && (
                <Progress value={progress} color="teal" size="sm" mt="sm" />
              )}
            </Card>
          );
        })}
      </Stack>
    </Container>
  );
}
