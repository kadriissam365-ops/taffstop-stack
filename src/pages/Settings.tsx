import {
  Card,
  Container,
  Stack,
  Title,
  Text,
  Button,
  Group,
  Switch,
  Code,
} from "@mantine/core";
import { useTaffstopStore } from "../store/useTaffstopStore";
import { useNavigate } from "react-router-dom";

export function SettingsPage() {
  const reset = useTaffstopStore((s) => s.reset);
  const colorScheme = useTaffstopStore((s) => s.colorScheme);
  const toggleColorScheme = useTaffstopStore((s) => s.toggleColorScheme);
  const exportData = useTaffstopStore((s) => s.exportData);
  const profile = useTaffstopStore((s) => s.profile);
  const navigate = useNavigate();

  const handleReset = () => {
    if (
      confirm(
        "Tout effacer ? Cette action est définitive (profil + journal)."
      )
    ) {
      reset();
      navigate("/onboarding");
    }
  };

  const handleExport = () => {
    const data = exportData();
    const blob = new Blob([data], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `taffstop-export-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <Container size="sm" py="md">
      <Stack gap="lg">
        <Title order={2}>Réglages</Title>

        <Card withBorder radius="md" p="lg">
          <Stack>
            <Group justify="space-between">
              <div>
                <Text fw={600}>Mode sombre</Text>
                <Text size="sm" c="dimmed">
                  Bascule le thème de l'app.
                </Text>
              </div>
              <Switch
                checked={colorScheme === "dark"}
                onChange={toggleColorScheme}
              />
            </Group>
          </Stack>
        </Card>

        <Card withBorder radius="md" p="lg">
          <Stack>
            <Text fw={600}>Profil actuel</Text>
            {profile ? (
              <Code block>
                {JSON.stringify(profile, null, 2)}
              </Code>
            ) : (
              <Text c="dimmed" size="sm">
                Aucun profil.
              </Text>
            )}
          </Stack>
        </Card>

        <Card withBorder radius="md" p="lg">
          <Stack>
            <div>
              <Text fw={600}>Données</Text>
              <Text size="sm" c="dimmed">
                Stockées localement via zustand + localStorage.
              </Text>
            </div>
            <Group>
              <Button variant="default" onClick={handleExport}>
                Exporter JSON
              </Button>
              <Button color="red" variant="light" onClick={handleReset}>
                Tout réinitialiser
              </Button>
            </Group>
          </Stack>
        </Card>
      </Stack>
    </Container>
  );
}
