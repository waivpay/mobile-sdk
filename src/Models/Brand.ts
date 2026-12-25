import type { Location } from "./Location";
import type { Tile } from "./Tile";

export class Brand {
    identifier!: string;
    name!: string;
    iap_enabled!: string;
    locations!: Location[];
    terms_of_use!: string;
    card_terms_and_conditions!: string;
    tiles!: Tile[];
    faqs!: string;
    privacy_policy!: string;
    profile_text!: string;
    home_page_text!: string;
    disable_parking_collection!: boolean;
    // Minimum supported app version from the brand payload, "version (build)"
    // e.g. "5.3 (85)"; the host app force-update check compares against it.
    android_supported_version!: string;
    ios_supported_version!: string;
  }
