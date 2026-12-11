
import { useLocation } from "react-router-dom";
import SEO from "./SEO";
import seoConfig from "../data/seo";

const RouteSEO = () => {
  const { pathname } = useLocation();

  const normalizedPath =
    pathname.replace(/\/+$/, "") || "/";

  const metadata = seoConfig[normalizedPath];

  if (!metadata) {
    return (
      <SEO
        title="Page Not Found"
        description="The requested LKNZMZD page could not be found."
        canonicalPath={normalizedPath}
        noIndex={true}
      />
    );
  }

  return (
    <SEO
      {...metadata}
      canonicalPath={normalizedPath}
    />
  );
};

export default RouteSEO;
