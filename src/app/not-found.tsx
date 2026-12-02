import { Container, Link, Section, Text, buttonVariants } from "@/components/atoms";
import { MainLayout } from "@/components/templates";

export default function NotFoundPage() {
  return (
    <MainLayout>
      <Section>
        <Container className="flex max-w-2xl flex-col items-start gap-6">
          <Text variant="eyebrow">خطای ۴۰۴</Text>
          <Text variant="h1">صفحه مورد نظر یافت نشد</Text>
          <Text variant="lead">
            نشانی واردشده وجود ندارد یا جابه‌جا شده است. می‌توانید به صفحه اصلی راتونا بازگردید.
          </Text>
          <Link href="/" className={buttonVariants({ variant: "primary", size: "md" })}>
            بازگشت به صفحه اصلی
          </Link>
        </Container>
      </Section>
    </MainLayout>
  );
}
