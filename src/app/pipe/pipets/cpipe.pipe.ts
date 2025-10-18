import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'pipe'
})
export class CpipePipe implements PipeTransform {

  transform(p: any) {

    if (p.AMorPM == "AM" && p.Gender == "M") {
      return `Hi Mr ${p.Name} Good Morning`
    }
    else if (p.AMorPM == "PM" && p.Gender == "M") {
      return `Hi Mr ${p.Name}  Good Afternoon`
    }
    else if (p.AMorPM == "AM" && p.Gender == "F") {
      return `Hi Miss ${p.Name} Good Morning`
    }
    else if (p.AMorPM == "PM" && p.Gender == "F") {
      return `Hi Miss ${p.Name} Good Afternoon`
    }
    else {
      return `please check the values that has been entered`
    }


  }

}
