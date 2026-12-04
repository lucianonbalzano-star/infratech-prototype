"use client";

import { useState } from "react";
import { StoryCard } from "@/components/resources/StoryCard";
import { Chip, Section } from "@/components/ui";
import { stories, storyCategories } from "@/content/stories";

export function StoriesList() {
  const [category, setCategory] = useState<string>("all");
  const results = stories.filter((story) => category === "all" || story.category === category);
  return (
    <Section code="S03" name="Category chips and grid">
      <h2 className="sr-only">All stories</h2>
      <div className="mb-8 flex flex-wrap gap-2" role="group" aria-label="Category">
        <Chip pressed={category === "all"} onClick={() => setCategory("all")}>
          All
        </Chip>
        {storyCategories.map((item) => (
          <Chip key={item.value} pressed={category === item.value} onClick={() => setCategory(item.value)}>
            {item.label}
          </Chip>
        ))}
      </div>
      <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {results.map((story) => (
          <li key={story.slug}>
            <StoryCard story={story} />
          </li>
        ))}
      </ul>
    </Section>
  );
}
