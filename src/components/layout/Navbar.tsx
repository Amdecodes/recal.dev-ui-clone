import Container from "../ui/Container";

export default function Navbar() {
  return (
    <nav>
      <Container>
        <div className="flex justify-between items-center py-4">
          <span className="font-semibold text-xl text-white">Recal</span>

          <ul className="flex gap-6">
            <li className="text-muted-foreground hover:text-foreground">
              <a href="#">Docs</a>
            </li>
            <li className="text-muted-foreground hover:text-foreground">
              <a href="#">Blog</a>
            </li>
          </ul>
        </div>
      </Container>
    </nav>
  );
}
