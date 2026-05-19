import { useState } from "react";
import {
  Card,
  Stack,
  Title,
  Text,
  Button,
  NumberInput,
  TextInput,
  Group,
  Table,
  ActionIcon,
  Container,
  Alert,
  SegmentedControl,
} from "@mantine/core";
import { IconTrash, IconCheck, IconFlame } from "@tabler/icons-react";
import dayjs from "dayjs";
import { useTaffstopStore } from "../store/useTaffstopStore";

export function LogPage() {
  const logs = useTaffstopStore((s) => s.logs);
  const addLog = useTaffstopStore((s) => s.addLog);
  const removeLog = useTaffstopStore((s) => s.removeLog);

  const [type, setType] = useState<"clean" | "relapse">("clean");
  const [count, setCount] = useState<number>(1);
  const [note, setNote] = useState("");

  const submit = () => {
    addLog({
      type,
      count: type === "relapse" ? count : 0,
      date: dayjs().format("YYYY-MM-DD"),
      note: note || undefined,
    });
    setNote("");
    setCount(1);
  };

  const sorted = [...logs].sort((a, b) =>
    b.createdAt.localeCompare(a.createdAt)
  );

  return (
    <Container size="md" py="md">
      <Stack gap="lg">
        <Title order={2}>Journal</Title>

        <Card withBorder radius="md" p="lg">
          <Stack>
            <SegmentedControl
              value={type}
              onChange={(v) => setType(v as "clean" | "relapse")}
              data={[
                { label: "Jour clean", value: "clean" },
                { label: "Rechute", value: "relapse" },
              ]}
              fullWidth
            />

            {type === "relapse" && (
              <NumberInput
                label="Nombre de cigarettes"
                value={count}
                onChange={(v) => setCount(Number(v) || 1)}
                min={1}
                max={60}
              />
            )}

            <TextInput
              label="Note (optionnel)"
              placeholder="Stress, soirée, café..."
              value={note}
              onChange={(e) => setNote(e.currentTarget.value)}
            />

            <Group justify="flex-end">
              <Button
                onClick={submit}
                color={type === "clean" ? "teal" : "red"}
                leftSection={
                  type === "clean" ? (
                    <IconCheck size={16} />
                  ) : (
                    <IconFlame size={16} />
                  )
                }
              >
                Enregistrer
              </Button>
            </Group>
          </Stack>
        </Card>

        <div>
          <Title order={4} mb="sm">
            Historique
          </Title>
          {sorted.length === 0 ? (
            <Alert color="gray" variant="light">
              Aucune entrée pour l'instant.
            </Alert>
          ) : (
            <Card withBorder radius="md" p={0}>
              <Table verticalSpacing="sm" horizontalSpacing="md">
                <Table.Thead>
                  <Table.Tr>
                    <Table.Th>Date</Table.Th>
                    <Table.Th>Type</Table.Th>
                    <Table.Th>Cigs</Table.Th>
                    <Table.Th>Note</Table.Th>
                    <Table.Th />
                  </Table.Tr>
                </Table.Thead>
                <Table.Tbody>
                  {sorted.map((log) => (
                    <Table.Tr key={log.id}>
                      <Table.Td>
                        <Text size="sm">
                          {dayjs(log.createdAt).format("DD/MM HH:mm")}
                        </Text>
                      </Table.Td>
                      <Table.Td>
                        <Text
                          size="sm"
                          c={log.type === "clean" ? "teal" : "red"}
                          fw={600}
                        >
                          {log.type === "clean" ? "Clean" : "Rechute"}
                        </Text>
                      </Table.Td>
                      <Table.Td>
                        <Text size="sm">{log.count || "—"}</Text>
                      </Table.Td>
                      <Table.Td>
                        <Text size="sm" c="dimmed">
                          {log.note ?? "—"}
                        </Text>
                      </Table.Td>
                      <Table.Td>
                        <ActionIcon
                          variant="subtle"
                          color="red"
                          onClick={() => removeLog(log.id)}
                          aria-label="Supprimer"
                        >
                          <IconTrash size={16} />
                        </ActionIcon>
                      </Table.Td>
                    </Table.Tr>
                  ))}
                </Table.Tbody>
              </Table>
            </Card>
          )}
        </div>
      </Stack>
    </Container>
  );
}
