export class Product {
  constructor(
    public name: string,
    public sku: string,
    public material: string,
    public baseMaterial: string,
    public quantity: number,
    public numberOfStones: number,
    public makingCharges: number,
    public purity: number,
    public gender: string,
    public color: string,
    public occasion: string,
    public weight: number,
    public description: string,
    public category: string,
    public totalPrice: number,
  ) {}
}
