export enum Status {
  ACTIVE = "active",
  INACTIVE = "inactive"
}

export enum ItemType {
  FOOD = "food",
  GROCERY = "grocery",
  PHARMACY = "pharmacy",
  COFFEE = "coffee",
  FLOWER = "flower",
  PET = "pet",
  HEALTHY_CORNER = "healthy_corner"
}

export enum WeekDay {
  Sunday = 0,
  Monday = 1,
  Tuesday = 2,
  Wednesday = 3,
  Thursday = 4,
  Friday = 5,
  Saturday = 6
}

export enum WorkStatus {
  OPEN = "open",
  CLOSED = "closed",
  FULL_DAY = "full_day"
}

export enum HolidayWorkStatus {
  CLOSED = WorkStatus.CLOSED,
  FULL_DAY = WorkStatus.FULL_DAY
}

export enum ValueType {
  PERCENTAGE = "percentage",
  FIXED = "fixed"
}

export enum PaymentMethod {
  CASH = "cash",
  CARD = "card"
}

export enum PaymentStatus {
  PAID = "paid",
  PENDING = "pending",
  FAILED = "failed"
}

export enum PaidCurrency {
  BASE = "base",
  SECONDARY = "secondary",
  MIXED = "mixed"
}

export enum SubscriptionPackage {
  MONTHLY = "monthly",
  YEARLY = "yearly"
}

export enum RatingAccountType {
  SHOP = "shop",
  RIDER = "rider"
}

export enum GeoLocationType {
  POINT = "point",
  POLYGON = "polygon"
}
