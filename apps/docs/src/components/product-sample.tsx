"use client";

import { Badge } from "@allfitone/react/components/badge";
import { Button } from "@allfitone/react/components/button";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@allfitone/react/components/card";
import { AreaChart } from "@allfitone/react/components/chart";
import { StatStrip, StatStripItem } from "@allfitone/react/components/stat-strip";

const adherenceByWeek = [
  { week: "21 Sep", rate: 62 },
  { week: "28 Sep", rate: 68 },
  { week: "5 Oct", rate: 71 },
  { week: "12 Oct", rate: 74 },
  { week: "19 Oct", rate: 75 },
  { week: "26 Oct", rate: 80 },
  { week: "2 Nov", rate: 82 },
  { week: "9 Nov", rate: 86 },
];

type SampleTheme = "dark" | "light";

const themeLabels: Record<SampleTheme, string> = {
  dark: "Dark theme",
  light: "Light theme",
};

/**
 * One slice of product interface, built only from public components, drawn
 * under a fixed theme so both can be compared on the same screen whatever
 * theme the guide itself is in.
 */
export function ProductSample({ theme }: { theme: SampleTheme }) {
  return (
    <figure className="product-sample">
      <div className="product-sample__surface" data-afo-theme={theme}>
        <Card>
          <CardHeader>
            <CardTitle>Strength cycle</CardTitle>
            <CardDescription>Week 2 of 4</CardDescription>
            <CardAction>
              <Badge>Active</Badge>
            </CardAction>
          </CardHeader>
          <CardContent className="product-sample__content">
            {/* The cells share a phone-wide card, so values and labels are short
                enough for one line each; the narrowest phones show two of them. */}
            <StatStrip>
              <StatStripItem value="42.8 t" label="Volume" />
              <StatStripItem className="product-sample__stat-secondary" value="18" label="Sessions" />
              <StatStripItem value="92%" label="On plan" />
            </StatStrip>
            <AreaChart
              aria-label={`Adherence by week, ${themeLabels[theme].toLowerCase()}`}
              data={adherenceByWeek}
              index="week"
              indexLabel="Week"
              series={[{ key: "rate", label: "Sessions logged" }]}
              domain={[0, 100]}
              formatValue={(value) => `${value}%`}
              formatIndex={(week) => `Week of ${week}`}
            />
          </CardContent>
          <CardFooter className="product-sample__actions">
            <Button type="button">Start session</Button>
            <Button type="button" variant="outline">Review</Button>
          </CardFooter>
        </Card>
      </div>
      <figcaption>{themeLabels[theme]}</figcaption>
    </figure>
  );
}
