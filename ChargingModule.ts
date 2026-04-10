export type SlotMeta = [string, string];

export interface IChargingSlot {
  id: number;
  vehicleNumber: string;
  chargingType: SlotMeta;
  counting: number;
}

export class BasicSlot implements IChargingSlot {
  id: number;
  vehicleNumber: string;
  chargingType: SlotMeta;
  counting: number;

  constructor(
    id: number,
    vehicleNumber: string,
    chargingType: SlotMeta,
    counting: number
  ) 
  {
    this.id = id;
    this.vehicleNumber = vehicleNumber;
    this.chargingType = chargingType;
    this.counting = counting;
  }

  getCharge(): string {
    const [bookingDate, location] = this.chargingType;

    return `id: ${this.id} |
vehicleNumber: ${this.vehicleNumber} |
bookingDate: ${bookingDate} |
location: ${location} |
counting: ${this.counting}`;
  }
}

export class FastChargingSlot extends BasicSlot {
  chargingSpeed: string;

  constructor(
    id: number,
    vehicleNumber: string,
    chargingType: SlotMeta,
    counting: number,
    chargingSpeed: string
  ) {
    super(id, vehicleNumber, chargingType, counting);
    this.chargingSpeed = chargingSpeed;
  }

  getCharge(): string {
    return (
      super.getCharge() +
      ` | chargingSpeed: ${this.chargingSpeed}`
    );
  }
}