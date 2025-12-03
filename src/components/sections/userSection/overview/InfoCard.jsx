import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export default function InfoCard({ children, title, value, newUser = null }) {
  return (
    <Card>
      <CardHeader>
        <div className="flex justify-between items-center">
          <CardTitle>{title}</CardTitle>
          <div
            className={
              title.toLowerCase().includes("premium")
                ? "overview-icon-premium"
                : "overview-icon-default"
            }
          >
            {children}
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <p className="text-3xl font-semibold">{value}</p>
      </CardContent>
      {newUser && (
        <CardFooter>
          <p className="text-green-600 text-sm">+{newUser} this month</p>
        </CardFooter>
      )}
    </Card>
  );
}
