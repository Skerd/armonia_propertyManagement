import type {MarketingPropertyTypeId} from "../marketingProjectsCatalog/marketingProjectsCatalog.shared.types";

export type MarketingPolygonCoordinate = {x: number; y: number};

export type MarketingPolygonItem = {
    _id: string;
    name: string;
    polygonCoordinates: MarketingPolygonCoordinate[];
    /** Set on unit polygons. The floor plan colors the shape from this. */
    status?: MarketingUnitCatalogStatus;
};

export type MarketingUnitCatalogStatus = "available" | "reserved" | "sold" | "unavailable";

export type MarketingUnitCatalogListItem = {
    _id: string;
    name: string;
    status: MarketingUnitCatalogStatus;
    areaSqm?: number;
    bedrooms?: number;
    bathrooms?: number;
    price?: number;
    /** True when the price is hidden by "show price on request" (unit or any parent). */
    priceOnRequest?: boolean;
    mainImage?: string;
    propertyType?: MarketingPropertyTypeId;
    floorLabel?: string;
    edificeId?: string;
    floorId?: string;
};

export type MarketingFloorCatalogListItem = {
    _id: string;
    name: string;
    mainImage?: string;
    imageGallery?: string[];
    videoGallery?: string[];
    levelNumber?: string | number;
    description?: string;
    areaSqm?: number;
    sharedSpaces?: string[];
    isAccessible?: boolean;
    hasEmergencyExit?: boolean;
    pricePerSqm?: number;
    verandaPricePerSqm?: number;
    /** True when this floor's rates are hidden by "show price on request". */
    priceOnRequest?: boolean;
    unitsCoordinates?: MarketingPolygonItem[];
    units?: MarketingUnitCatalogListItem[];
};

export type MarketingEdificePriceHistoryEntry = {
    price: number;
    currency?: {symbol?: string; abbreviation?: string};
    changedAt?: string;
};

export type MarketingEdificeCatalogListItem = {
    _id: string;
    name: string;
    mainImage?: string;
    imageGallery?: string[];
    videoGallery?: string[];
    location?: string;
    street?: string;
    city?: string;
    postalCode?: string;
    totalAreaSqm?: number;
    greenAreaSqm?: number;
    floorCount?: number;
    floorsAboveGround?: number;
    floorsUnderGround?: number;
    parkingSpaces?: number;
    garages?: number;
    distanceFromCityCenterM?: number;
    investedAmount?: number;
    investedCurrency?: string;
    pricePerSqm?: number;
    verandaPricePerSqm?: number;
    saleCurrency?: string;
    /** True when the edifice's prices (per m² and history) are hidden by "show price on request". */
    priceOnRequest?: boolean;
    energyClass?: string;
    expectedCompletionYear?: number;
    constructionStartYear?: number;
    commercialFacilities?: string[];
    neighborhoodFacilities?: string[];
    constructors?: string[];
    unitCount?: number;
    availableUnitCount?: number;
    soldUnitCount?: number;
    priceHistory?: MarketingEdificePriceHistoryEntry[];
    floorsCoordinates?: MarketingPolygonItem[];
    floors?: MarketingFloorCatalogListItem[];
};

export type MarketingProjectCatalogSingleItem = {
    _id: string;
    name: string;
    slug?: string;
    location?: string;
    city?: string;
    mainImage?: string;
    imageGallery?: string[];
    videoGallery?: string[];
    minSharePrice?: number;
    maxSharePrice?: number;
    projectedYieldPercent?: number;
    ownershipType?: "full" | "co-ownership" | "tokenization";
    status?: string;
    unitCount?: number;
    availableUnitCount?: number;
    soldUnitCount?: number;
    edificeCount?: number;
    floorCount?: number;
    propertyTypes?: MarketingPropertyTypeId[];
    bedroomRange?: {min: number; max: number};
    areaSqmRange?: {min: number; max: number};
    description?: string;
    amenities?: string[];
    latitude?: number;
    longitude?: number;
    floorPlans?: {label: string; url: string}[];
    socialLinks?: {name: string; link: string; logo?: string}[];
    edificesCoordinates?: MarketingPolygonItem[];
    edifices?: MarketingEdificeCatalogListItem[];
};

export type MarketingProjectCatalogSingleFormResponseType = {
    project: MarketingProjectCatalogSingleItem;
};
