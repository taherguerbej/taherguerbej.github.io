import { type FocusArea } from "@/types/portfolio-types";

export interface FocusNodeCardProps {
  area: FocusArea;
  index: number;
  active: boolean;
  onActive: (index: number | null) => void;
  onOpen: (index: number) => void;
}

export interface FocusDetailsModalProps {
  area: FocusArea;
  onClose: () => void;
}
