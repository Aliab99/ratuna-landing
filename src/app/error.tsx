"use client";

import { useEffect } from "react";
import { Button, Container, Section, Text } from "@/components/atoms";

export type ErrorPageProps = {
  error: Error & { digest?: string };
  reset: () => void;
};

export default function ErrorPage({ error, reset }: ErrorPageProps) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <Section>
      <Container className="flex max-w-xl flex-col items-start gap-4">
        <Text variant="h2">خطایی رخ داد</Text>
        <Text variant="muted">
          متاسفانه در بارگذاری این بخش مشکلی پیش آمد. لطفاً دوباره تلاش کنید.
        </Text>
        <Button onClick={reset}>تلاش مجدد</Button>
      </Container>
    </Section>
  );
}
