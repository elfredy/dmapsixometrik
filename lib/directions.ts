import type { Goal, Riasec, WorkValue } from "./types";

export type Direction = {
  title: string;
  riasec: Riasec[];
  values: WorkValue[];
  goals: Goal[];
  nextStep: string;
};

export const DIRECTIONS: Direction[] = [
  {
    title: "Texniki xidmət və montaj",
    riasec: ["R", "C"],
    values: ["achievement", "workingConditions"],
    goals: ["first", "change", "return"],
    nextStep: "Praktik bacarıq üzrə qısa təlim və iş sınağı barədə məsləhətçi ilə danışın.",
  },
  {
    title: "Anbar, logistika və əməliyyat",
    riasec: ["R", "C"],
    values: ["workingConditions", "support"],
    goals: ["first", "return"],
    nextStep: "İş saatı və fiziki şərtləri nəzərə alan vakansiyalara baxın.",
  },
  {
    title: "Məlumat və ofis əməliyyatları",
    riasec: ["C", "I"],
    values: ["achievement", "support"],
    goals: ["first", "change", "return"],
    nextStep: "Cədvəl, sənəd və dəqiqlik tələb edən işlər üçün qısa rəqəmsal təlim uyğun ola bilər.",
  },
  {
    title: "Müştəri xidməti",
    riasec: ["S", "E"],
    values: ["relationships", "recognition"],
    goals: ["first", "return", "change"],
    nextStep: "Ünsiyyət situasiyalarını məsləhətçi ilə birlikdə nəzərdən keçirin.",
  },
  {
    title: "Sosial dəstək və qayğı",
    riasec: ["S"],
    values: ["relationships", "support"],
    goals: ["first", "change", "return"],
    nextStep: "İnsanlarla işləyən rollar və tələb olunan hazırlıq barədə məlumat alın.",
  },
  {
    title: "Satış və əlaqələndirmə",
    riasec: ["E", "S"],
    values: ["recognition", "achievement"],
    goals: ["first", "change", "self"],
    nextStep: "Nəticə və ünsiyyət tələb edən rollar üçün qısa hazırlıq planı qurun.",
  },
  {
    title: "Kiçik sahibkarlıq və özünüməşğulluq",
    riasec: ["E", "R"],
    values: ["independence", "achievement"],
    goals: ["self", "change"],
    nextStep: "Özünüməşğulluq proqramı və ilkin biznes addımları barədə məsləhət alın.",
  },
  {
    title: "Yaradıcı xidmət və məzmun",
    riasec: ["A", "E"],
    values: ["independence", "recognition"],
    goals: ["first", "change", "self"],
    nextStep: "İş nümunəsi və portfel üçün bir kiçik tapşırıq seçin.",
  },
  {
    title: "Təlim və öyrətmə dəstəyi",
    riasec: ["S", "A"],
    values: ["relationships", "achievement"],
    goals: ["change", "return", "first"],
    nextStep: "İzah etmək və öyrətmək bacarığının hansı rollarda lazım olduğunu nəzərdən keçirin.",
  },
  {
    title: "Keyfiyyət və proses nəzarəti",
    riasec: ["C", "I"],
    values: ["achievement", "workingConditions"],
    goals: ["change", "return", "first"],
    nextStep: "Dəqiqlik və qayda tələb edən işlər üçün uyğun təlimə baxın.",
  },
];
