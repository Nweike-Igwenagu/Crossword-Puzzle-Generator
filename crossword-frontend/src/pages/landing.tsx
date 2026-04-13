import { Link } from "react-router-dom";
import { Button } from "../components/ui/button";
import { Avatar, AvatarFallback } from "../components/ui/avatar";
import { MainLayout } from "../components/main-layout";

type TeamMember = {
  name: string;
  regNo: string;
  avatarUrl?: string;
};

function initialsFromName(name: string) {
  const parts = name.trim().split(/\s+/);
  const first = parts[0]?.[0] ?? "";
  const second = parts[1]?.[0] ?? "";
  return (first + second).toUpperCase();
}

function formatName(name: string) {
  return name
    .toLowerCase()
    .split(" ")
    .filter(Boolean)
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");
}

function TeamCard({ member }: { member: TeamMember }) {
  const displayName = formatName(member.name);

  return (
    <div className="flex items-center gap-4 bg-background p-4">
      <Avatar>
        <AvatarFallback>{initialsFromName(displayName)}</AvatarFallback>
      </Avatar>

      <div className="min-w-0">
        <p className="truncate text-lg font-semibold">{displayName}</p>
        <p className="text-sm text-muted-foreground">{member.regNo}</p>
      </div>
    </div>
  );
}

export default function Landing() {
  const teamMembers: TeamMember[] = [
    { name: "IGWENAGU CHINWEIKE OBIORA", regNo: "2023/257473" },
    { name: "EZEUGWU ISAIAH CHINONSO", regNo: "2023/258233" },
    { name: "EZEUKO GOODLUCK CHINEDU", regNo: "2023/256546" },
    { name: "EZIKE CHIMDIOGO", regNo: "2023/252247" },
    { name: "EZUGWU CHIDERA BARTHOLOMEW", regNo: "2023/256562" },
    { name: "EZUGWU EMMANUEL CHUKWUDI", regNo: "2023/258223" },
    { name: "EZUGWU KOSISOCHUKWU ROWLAND", regNo: "2023/257042" },
    { name: "EZUGWU LINUS CHUKWUEMEKA", regNo: "2023/259803" },
    { name: "GABRIEL-IMERI JOSHUA NMESOMA", regNo: "2023/258401" },
    { name: "GEORGE CHIDERA", regNo: "2023/253811" },
    { name: "GREATNESS NDIWE", regNo: "202331155359CF" },
    { name: "IBEKWE CHIDERA ANTHONY", regNo: "2023/256554" },
    { name: "IBEMGBO REJOICE CHIOMA", regNo: "2023/252499" },
    { name: "ICHIOHA EKPEREKA CYNTHIA", regNo: "2023/260256" },
    { name: "IFEANACHO OKECHUKWU CAIUS", regNo: "2023/253289" },
    { name: "IFEANYI EMMANUEL UCHENNA", regNo: "2023/253159" },
    { name: "IGNATIUS UGOCHUKWU ELVIS", regNo: "2023/261130" },
    { name: "IGWE FAVOUR CHIDERA", regNo: "2023/253412" },
    { name: "IGWEIKE JOSEPH-PRAISE UBANKENNA", regNo: "2023/253013" },
    { name: "IKE OBINNA KENNEDY", regNo: "2023/256718" },
  ];

  return (
    <MainLayout>
      {/* Hero Section */}
      <section className="grid items-center gap-8 lg:grid-cols-2 lg:gap-10">
        <div className="flex flex-col gap-6">
          <header className="flex flex-col gap-3">
            <h2 className="text-4xl leading-tight tracking-tight sm:text-5xl lg:text-7xl">
              Welcome to Crossword Puzzle Generator
            </h2>
            <p className="text-2xl text-muted-foreground">By Group 9</p>
          </header>

          <div className="flex flex-wrap gap-3">
            <Link to="/generate">
              <Button className="bg-black py-5 px-4 text-base text-white hover:bg-black/90">
                Generate New
              </Button>
            </Link>
          </div>
        </div>

        <div className="flex justify-center lg:justify-end">
          <img
            src="/images/crossword-puzzle-hero.png"
            alt="Crossword puzzle illustration"
            className="h-auto w-full max-w-xl object-contain"
          />
        </div>
      </section>

      {/* Team Section*/}
      <section className="mt-16">
        <h3 className="text-center text-3xl font-semibold">The Team</h3>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {teamMembers.map((member) => (
            <TeamCard key={member.regNo} member={member} />
          ))}
        </div>
      </section>
    </MainLayout>
  );
}
