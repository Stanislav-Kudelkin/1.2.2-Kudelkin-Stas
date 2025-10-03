import { carsList, Car } from './cars.const'

function CarRow({ car }: { car: Car }) {
  return (
    <tr>
      <td>
        {car.brand} {car.model}
      </td>
      <td>
        {car.price} {car.сurrency}
      </td>
      <td>{car.year}</td>
      <td>
        <select>
          {car.color.map((color) => (
            <option key={color} value={color}>
              {color}
            </option>
          ))}
        </select>
      </td>
      <td>
        <button disabled={car.isReserved}>
          {car.isReserved ? 'Забронировать' : 'Забронировать'}
        </button>
      </td>
    </tr>
  )
}

export default function CarTable() {
  return (
    <table>
      <thead>
        <tr>
          <th>Марка</th>
          <th>Цена</th>
          <th>Год</th>
          <th>Цвет</th>
          <th>Заказать</th>
        </tr>
      </thead>
      <tbody>
        {carsList.map((car) => (
          <CarRow key={`${car.brand}-${car.model}`} car={car} />
        ))}
      </tbody>
    </table>
  )
}
