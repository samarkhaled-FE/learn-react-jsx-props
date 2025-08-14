import './PizzaList.css';

// PizzaList expects a pizzas array and an optional renderPizza child function for custom rendering
export default function PizzaList({ pizzas, children }) {
  return (
    <div className="pizzas">
      {pizzas.map((pizza) =>
        children ? (
          children(pizza)
        ) : (
          <div
            key={pizza.number}
            className={`pizza ${pizza.soldOut ? "sold-out" : ""}`}
          >
            <img src={pizza.img} alt={pizza.title} />
            <div>
              <h3>{pizza.title}</h3>
              <p>
                <em>{pizza.describtion}</em>
              </p>
              <span>{pizza.soldOut ? "SOLD OUT" : pizza.price}</span>
            </div>
          </div>
        )
      )}
    </div>
  );
}


/**
 010-i want send data asaprops
  (array of object called pizzs and pizza one send style deffinition for pizza component as a cgilderen prop)

02- i want to render pizza component with the data from the pizzas array


03-
{ pizzas, children }  this is the destructuring of the props object passed to the PizzaList component.
بدل مااكتب كدا 
function PizzaList(props) {
  const pizzas = props.pizzas;
  const children = props.children;

  04- return بقوله  رجعلي الواجهةة بقا
  map ف كل مرة هتنفذلي ui
  ولابد معاه keys علشان تتابع كل بيتزا ع حدى 
05- if children is provided, use it to render each pizza


60-  children ? children(pizza) : ( ... )
📌 يعني إيه؟

لو اللي استدعى PizzaList بعتلك طريقة خاصة لعرض كل بيتزا (يعني استخدم children) → استعمليها.

لو لا، يبقى استعملي الشكل العادي (الصورة - الاسم - الوصف - السعر).

🧠 يعني: المكون ذكي، لو حد قال له “اعرض البيتزا بطريقة مختلفة” يسمع الكلام. لو محدش قاله، يعرضها بالشكل الافتراضي.





























 */