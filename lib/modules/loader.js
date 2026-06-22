import { Loader } from "@googlemaps/js-api-loader";

const loader = new Loader({
  apiKey: "AIzaSyAEqRNclw15PqjpmrwE4T7muBArvuWKm58",
  version: "weekly",
  libraries: ["places"],
});
export default loader;
