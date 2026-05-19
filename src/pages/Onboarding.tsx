import { useState } from "react";
import {
  Card,
  Stack,
  Title,
  Text,
  NumberInput,
  Button,
  Container,
  Group,
} from "@mantine/core";
import { DateTimePicker } from "@mantine/dates";
import dayjs from "dayjs";
import { useTaffstopStore } from "../store/useTaffstopStore";
import { useNavigate } from "react-router-dom";

export function OnboardingPage() {
  const setProfile = useTaffstopStore((s) => s.setProfile);
  const navigate = useNavigate();
  const [quitDate, setQuitDate] = useState<Date | null>(new Date());
  const [cigsPerDay, setCigsPerDay] = useState<number>(15);
  const [packPrice, setPackPrice] = useState<number>(12);

  const submit = () => {
    if (!quitDate) return;
    setProfile({
      quitDate: dayjs(quitDate).toISOString(),
      cigsPerDay,
      packPrice,
    });
    navigate("/");
  };

  return (
    <Container size="xs" py="xl">
      <Card withBorder shadow="sm" radius="md" p="xl">
        <Stack>
          <div>
            <Title order={2}>Bienvenue sur Taffstop</Title>
            <Text c="dimmed" size="sm">
              Configure ton profil pour démarrer le suivi.
            </Text>
          </div>

          <DateTimePicker
            label="Date d'arrêt"
            placeholder="Choisir une date"
            value={quitDate}
            onChange={(v) => setQuitDate(v ? new Date(v) : null)}
            maxDate={new Date()}
          />

          <NumberInput
            label="Cigarettes par jour (avant arrêt)"
            value={cigsPerDay}
            onChange={(v) => setCigsPerDay(Number(v) || 0)}
            min={1}
            max={100}
          />

          <NumberInput
            label="Prix du paquet (€)"
            value={packPrice}
            onChange={(v) => setPackPrice(Number(v) || 0)}
            min={1}
            max={50}
            decimalScale={2}
            step={0.5}
          />

          <Group justify="flex-end" mt="md">
            <Button onClick={submit} disabled={!quitDate}>
              Démarrer
            </Button>
          </Group>
        </Stack>
      </Card>
    </Container>
  );
}
