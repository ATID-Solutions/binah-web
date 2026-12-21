import coceo from "./assets/coceo.webp?url";
import reservas from "./assets/reservas.webp?url";
import soporte from "./assets/soporte.webp?url";
import ventas from "./assets/ventas.webp?url";
import "./mascot.css";

// Binah's 3D portraits (ATID-Solutions/binah#2853). Co-CEO uses happy-avatar
// unchanged. Sales adds a headset to the wave pose, support a laptop to
// the idea pose, and bookings a calendar to the point pose.
const portraits = { coceo, ventas, soporte, reservas };
export type AgentRole = keyof typeof portraits;

interface Props {
  agent: AgentRole;
  size: number;
  variant?: "avatar" | "portrait";
}

// The surrounding label identifies the agent, including in the product shots.
export default function AgentMascot({ agent, size, variant = "avatar" }: Props) {
  return (
    <img
      className={variant === "avatar" ? "agent-avatar" : "agent-portrait"}
      src={portraits[agent]}
      width={size}
      height={size}
      alt=""
      decoding="async"
    />
  );
}
