import { Link } from "react-router-dom";

const NotFound = () => (
  <div className="mx-auto flex max-w-xl flex-col items-center gap-4 px-4 py-28 text-center">
    <p className="pixel-heading text-7xl text-ore-void">404</p>
    <h1 className="text-xl font-semibold">You fell into the void</h1>
    <p className="text-muted-foreground">This tunnel doesn't lead anywhere. Head back to the surface.</p>
    <Link to="/" className="bevel rounded-sm bg-primary px-5 py-3 font-semibold text-white hover:brightness-110">
      Back to Home
    </Link>
  </div>
);

export default NotFound;
