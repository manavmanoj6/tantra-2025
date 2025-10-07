import { getEventById } from "@/lib/events"
import { notFound } from "next/navigation"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { QRCodeImage } from "@/components/qr-code"
import { CTAButton } from "@/components/cta-button"
import { Section } from "@/components/section"

export default function EventRegisterPage({ params }: { params: { id: string } }) {
  const event = getEventById(params.id)
  if (!event) return notFound()

  return (
    <main>
      <Section className="mx-auto max-w-5xl px-6 py-16">
        <div className="mb-8">
          <h1 className="text-3xl font-bold">Register • {event.title}</h1>
          <p className="mt-2 text-muted-foreground">
            Scan the QR to pay and complete your registration. Keep the reference ID safe.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-5">
          <Card className="panel-glass md:col-span-3">
            <CardHeader>
              <CardTitle>Payment</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col items-center gap-6 py-8">
              <QRCodeImage value={event.paymentUrl} size={220} alt={`${event.title} payment QR`} />
              <div className="w-full text-center">
                <p className="text-sm text-muted-foreground">Amount</p>
                <p className="text-2xl font-semibold">₹{event.priceINR}</p>
                <p className="mt-2 text-xs text-muted-foreground break-all">Payment URL: {event.paymentUrl}</p>
              </div>
            </CardContent>
          </Card>

          <aside className="md:col-span-2">
            <Card className="panel-glass">
              <CardHeader>
                <CardTitle>What happens next?</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <p className="text-sm text-muted-foreground">
                  After payment, you’ll receive a confirmation via email/SMS. Bring the QR or reference ID on the event
                  day for verification.
                </p>
                <CTAButton asChild className="w-full">
                  <a href={`/events/${event.id}`}>Back to {event.title}</a>
                </CTAButton>
              </CardContent>
            </Card>

            <Card className="panel-glass mt-6">
              <CardHeader>
                <CardTitle>Need help?</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  If the QR doesn’t scan, use the Payment URL above in your UPI app or contact support.
                </p>
              </CardContent>
            </Card>
          </aside>
        </div>
      </Section>
    </main>
  )
}
