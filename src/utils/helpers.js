import { Globe, Cpu, Briefcase, Heart, Trophy } from "lucide-react";

export const formatDate = (dateString) => {
  const options = { year: "numeric", month: "long", day: "numeric" };
  return new Date(dateString).toLocaleDateString("en-US", options);
};

export const formatViews = (views) => {
  if (views >= 1000) {
    return (views / 1000).toFixed(1) + "K";
  }
  return views.toString();
};

export const getCategoryIcon = (category) => {
  const icons = {
    World: Globe,
    Technology: Cpu,
    Business: Briefcase,
    Health: Heart,
    Sports: Trophy,
  };
  return icons[category] || Globe;
};

export const getCurrentDate = () => {
  return new Date().toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });
};
