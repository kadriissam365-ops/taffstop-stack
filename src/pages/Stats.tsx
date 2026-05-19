import { Card, Container, Stack, Title, Text } from "@mantine/core";
import { Line, Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title as ChartTitle,
  Tooltip,
  Legend,
  Filler,
} from "chart.js";
import dayjs from "dayjs";
import { useTaffstopStore } from "../store/useTaffstopStore";
import { buildDailySeries } from "../lib/calculations";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ChartTitle,
  Tooltip,
  Legend,
  Filler
);

export function StatsPage() {
  const profile = useTaffstopStore((s) => s.profile);
  const logs = useTaffstopStore((s) => s.logs);

  if (!profile) return null;
  const series = buildDailySeries(profile, logs, 14);
  const labels = series.map((s) => dayjs(s.date).format("DD/MM"));

  return (
    <Container size="lg" py="md">
      <Stack gap="lg">
        <Title order={2}>Statistiques</Title>

        <Card withBorder radius="md" p="lg">
          <Text fw={600} mb="sm">
            Économies cumulées (14 derniers jours)
          </Text>
          <Line
            data={{
              labels,
              datasets: [
                {
                  label: "€ économisés",
                  data: series.reduce<number[]>((acc, point, i) => {
                    acc.push((acc[i - 1] ?? 0) + point.saved);
                    return acc;
                  }, []),
                  borderColor: "rgb(20, 184, 166)",
                  backgroundColor: "rgba(20, 184, 166, 0.2)",
                  fill: true,
                  tension: 0.3,
                },
              ],
            }}
            options={{
              responsive: true,
              plugins: { legend: { display: false } },
            }}
          />
        </Card>

        <Card withBorder radius="md" p="lg">
          <Text fw={600} mb="sm">
            Rechutes par jour (14 derniers jours)
          </Text>
          <Bar
            data={{
              labels,
              datasets: [
                {
                  label: "Cigarettes",
                  data: series.map((s) => s.cigs),
                  backgroundColor: "rgba(239, 68, 68, 0.7)",
                },
              ],
            }}
            options={{
              responsive: true,
              plugins: { legend: { display: false } },
              scales: { y: { beginAtZero: true, ticks: { precision: 0 } } },
            }}
          />
        </Card>
      </Stack>
    </Container>
  );
}
