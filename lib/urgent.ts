// What to do when it can't wait until the shop opens (/contact).
//
// Danger to people first, then to the house, then the machine. In each line the caution comes
// before the step it limits; lib/content-rules.ts checks that for water near power.

export interface UrgentStep {
  sign: string;
  action: string;
}

export const URGENT: UrgentStep[] = [
  { sign: "Smoke, flames or a carbon monoxide alarm", action: "Get everyone out, then call 911." },
  {
    sign: "You smell gas",
    action:
      "Get everyone out. Don't touch a light switch or use a phone inside. Call 911 from a safe distance, then your gas company.",
  },
  {
    sign: "Water near a plug or an outlet",
    action:
      "Stay out of the water. If you'd have to stand in water to reach the breaker, call your electric company. If not, switch the power off there. Once the power is off, close the water valve.",
  },
  { sign: "A hot or burnt smell", action: "Unplug the appliance if you can do that safely, and leave it off." },
];
