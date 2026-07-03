function App() {
  return (
    <div className="App">
      <h1>Hello, World!</h1>
    </div>
  )
}

class Car{
  constructor(name){
    this.brand=name;
  }

  present(){
    return 'I have a '+this.brand;
  }
}
class Model extends Car{
  constructor(name, model){
    super(name);
    this.model=model;
  }
  show(){
    return this.present()+', it is a '+this.model;
  }

}
//const myCar=new Car("Ford");
const myModel=new Model("Ford", "Mustang");
//myCar.present();
myModel.show();
export default App
