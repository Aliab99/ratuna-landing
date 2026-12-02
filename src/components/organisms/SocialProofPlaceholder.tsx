import { Container } from "@/components/atoms/Container";
import { Section } from "@/components/atoms/Section";
import { Text } from "@/components/atoms/Text";
import { socialProofPlaceholder } from "@/constants";

export type SocialProofPlaceholderProps = {
  enabled?: boolean;
};

/**
 * Hidden-by-default placeholder for future verified customer logos or testimonials.
 * Renders nothing unless explicitly enabled with verified, non-fabricated entries.
 */
export function SocialProofPlaceholder({
  enabled = socialProofPlaceholder.enabled,
}: SocialProofPlaceholderProps) {
  if (!enabled || socialProofPlaceholder.items.length === 0) {
    return null;
  }

  return (
    <Section className="hidden border-t border-border">
      <Container>
        <Text variant="h2">{socialProofPlaceholder.title}</Text>
      </Container>
    </Section>
  );
}
