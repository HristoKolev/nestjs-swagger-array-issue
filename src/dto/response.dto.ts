export class App {
  /**
   * Name of the app.
   * @example "example-app"
   */
  public name!: string;
}

export class AppDataResult {
  /**
   * Returned rows. Might be less than `total` if the data is being paged.
   */
  public items!: App[];

  /**
   * Total number of rows that match the filters.
   * Used when paging.
   * @example 100
   */
  public total!: number; //in case of paging this will show the total items count
}
