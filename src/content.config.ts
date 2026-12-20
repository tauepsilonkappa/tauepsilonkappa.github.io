import { defineCollection } from "astro:content";
import { file } from "astro/loaders";
import { z } from "astro/zod";

const members = defineCollection({
  loader: file("src/data/members.json"),
  schema: ({ image }) =>
    z.object({
      name: z.string().min(1),
      // Add each new pledge class here.
      class: z.enum(["beta", "gamma", "delta", "epsilon", "zeta", "eta", "theta", "iota"]),
      major: z.string().min(1),
      year: z.enum(["Freshman", "Sophomore", "Junior", "Senior", "Grad Student"]),
      // Without a photo, the card shows initials.
      photo: image().optional(),
      linkedin: z.url().optional(),
    }),
});

const alumni = defineCollection({
  loader: file("src/data/alumni.json"),
  schema: ({ image }) =>
    z.object({
      name: z.string().min(1),
      class: z.enum(["founders", "founding", "alpha", "beta", "gamma", "delta", "zeta", "eta"]),
      role: z.string(),
      company: z.string(),
      degree: z.string(),
      photo: image().optional(),
      linkedin: z.url().optional(),
    }),
});

export const collections = { members, alumni };
