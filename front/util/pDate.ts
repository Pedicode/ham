export class Pdate {
  private _date = new Date();
  private _sepreat_date = this._date.toLocaleDateString("fa-IR").split("/");
  private _weekday = this._date.toLocaleDateString("fa-IR", {
    weekday: "long"
  });
  private _month = this._date.toLocaleDateString("fa-IR", { month: "long" });

  getPdateAlfaFormat() {
    return `${this._weekday} ${this._sepreat_date[2]} ${this._month} ${this._sepreat_date[0]}`;
  }
  getPdateNumericFormat(): string {
    const [year, month, day] = this._sepreat_date;
    const pad = (s: string) => s.padStart(2, "0");
    return `${year}/${pad(month)}/${pad(day)}`;
  }
}
