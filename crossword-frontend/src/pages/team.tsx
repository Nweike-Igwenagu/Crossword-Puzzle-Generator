import { AnimatedPage } from "../components/animated-page";
import { MainLayout } from "../components/main-layout";
import { Avatar, AvatarFallback } from "../components/ui/avatar";

type TeamMember = {
  name: string;
  regNo: string;
  role: "Developer" | "Researcher";
};

export function initialsFromName(name: string) {
  const parts = name.trim().split(/\s+/);
  const first = parts[0]?.[0] ?? "";
  const second = parts[1]?.[0] ?? "";
  return (first + second).toUpperCase();
}

export function formatName(name: string) {
  return name
    .toLowerCase()
    .split(" ")
    .filter(Boolean)
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");
}

export function TeamCard({ member }: { member: TeamMember }) {
  const displayName = formatName(member.name);

  return (
    <div className="flex items-center gap-4 bg-background p-4">
      <Avatar>
        <AvatarFallback>{initialsFromName(displayName)}</AvatarFallback>
      </Avatar>

      <div className="min-w-0">
        <p className="truncate text-lg font-medium">{displayName}</p>
        <p className="text-sm text-muted-foreground">{member.regNo}</p>
        <p className="text-sm text-gray-5npm run dev00 italic">{member.role}</p>
      </div>
    </div>
  );
}

export function TeamSection() {
  const teamMembers: TeamMember[] = [
    {
      name: "IGWENAGU CHINWEIKE OBIORA",
      regNo: "2023/257473",
      role: "Developer",
    },
    {
      name: "EZEUGWU ISAIAH CHINONSO",
      regNo: "2023/258233",
      role: "Researcher",
    },
    {
      name: "EZEUKO GOODLUCK CHINEDU",
      regNo: "2023/256546",
      role: "Researcher",
    },
    { name: "EZIKE CHIMDIOGO", regNo: "2023/252247", role: "Researcher" },
    {
      name: "EZUGWU CHIDERA BARTHOLOMEW",
      regNo: "2023/256562",
      role: "Researcher",
    },
    {
      name: "EZUGWU EMMANUEL CHUKWUDI",
      regNo: "2023/258223",
      role: "Researcher",
    },
    {
      name: "EZUGWU KOSISOCHUKWU ROWLAND",
      regNo: "2023/257042",
      role: "Researcher",
    },
    {
      name: "EZUGWU LINUS CHUKWUEMEKA",
      regNo: "2023/259803",
      role: "Researcher",
    },
    {
      name: "GABRIEL-IMERI JOSHUA NMESOMA",
      regNo: "2023/258401",
      role: "Researcher",
    },
    { name: "GEORGE CHIDERA", regNo: "2023/253811", role: "Researcher" },
    {
      name: "GREATNESS NDIWE",
      regNo: "202331155359CF",
      role: "Researcher",
    },
    {
      name: "IBEKWE CHIDERA ANTHONY",
      regNo: "2023/256554",
      role: "Researcher",
    },
    {
      name: "IBEMGBO REJOICE CHIOMA",
      regNo: "2023/252499",
      role: "Researcher",
    },
    {
      name: "ICHIOHA EKPEREKA CYNTHIA",
      regNo: "2023/260256",
      role: "Researcher",
    },
    {
      name: "IFEANACHO OKECHUKWU CAIUS",
      regNo: "2023/253289",
      role: "Researcher",
    },
    {
      name: "IFEANYI EMMANUEL UCHENNA",
      regNo: "2023/253159",
      role: "Researcher",
    },
    {
      name: "IGNATIUS UGOCHUKWU ELVIS",
      regNo: "2023/261130",
      role: "Researcher",
    },
    {
      name: "IGWE FAVOUR CHIDERA",
      regNo: "2023/253412",
      role: "Researcher",
    },
    {
      name: "IGWEIKE JOSEPH-PRAISE UBANKENNA",
      regNo: "2023/253013",
      role: "Researcher",
    },
    {
      name: "IKE OBINNA KENNEDY",
      regNo: "2023/256718",
      role: "Researcher",
    },
  ];

  return (
    <section className="mt-16" id="team">
      <h3 className="text-center text-3xl font-semibold">Meet The Team</h3>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {teamMembers.map((member) => (
          <TeamCard key={member.regNo} member={member} />
        ))}
      </div>
    </section>
  );
}

export default function Team() {
  return (
    <AnimatedPage>
      <MainLayout>
        {/* Hero Section */}
        <section className="py-20">
          <div className="flex flex-col justify-center items-center text-4xl leading-tight tracking-tight sm:text-5xl lg:text-7xl">
            <h1>Built By Group 9</h1>
          </div>
        </section>

        {/* Team Section*/}
        <TeamSection />
      </MainLayout>
    </AnimatedPage>
  );
}
