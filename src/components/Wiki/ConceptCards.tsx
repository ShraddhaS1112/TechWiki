import { useState, type ReactNode } from "react";
import clsx from "clsx";
import CodeBlock from "@theme/CodeBlock";
import type { TopicCard } from "./types";
import styles from "./styles.module.css";

type ConceptCardsProps = {
  cards: TopicCard[];
};

/**
 * Clickable tiles. Each tile shows a short definition; clicking it expands the
 * tile in place to reveal the longer explanation and a small example.
 */
export default function ConceptCards({ cards }: ConceptCardsProps): ReactNode {
  const [openCard, setOpenCard] = useState<string | null>(null);

  return (
    <div className={styles.grid}>
      {cards.map((card) => {
        const isOpen = openCard === card.title;
        const hasDetail = Boolean(card.detail || card.code);
        const panelId = `card-panel-${card.title.replace(/\W+/g, "-").toLowerCase()}`;

        return (
          <div
            key={card.title}
            className={clsx(styles.tile, isOpen && styles.tileOpen)}
          >
            <button
              type="button"
              className={styles.tileButton}
              aria-expanded={isOpen}
              aria-controls={hasDetail ? panelId : undefined}
              onClick={() => setOpenCard(isOpen ? null : card.title)}
            >
              {card.icon ? (
                <span className={styles.cardIcon}>{card.icon}</span>
              ) : null}
              <span className={styles.cardTitle}>{card.title}</span>
              <span className={styles.cardText}>{card.definition}</span>
              {hasDetail ? (
                <span className={styles.tileHint}>
                  {isOpen ? "Click to collapse ▴" : "Click to learn more ▾"}
                </span>
              ) : null}
            </button>

            {isOpen && hasDetail ? (
              <div id={panelId} className={styles.tileDetail}>
                {card.detail ? <p>{card.detail}</p> : null}
                {card.code ? (
                  <CodeBlock language={card.code.language}>
                    {card.code.snippet}
                  </CodeBlock>
                ) : null}
              </div>
            ) : null}
          </div>
        );
      })}
    </div>
  );
}
