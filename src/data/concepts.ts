import { ConceptDefinition } from '../types/oop';

export const CONCEPTS: ConceptDefinition[] = [
  {
    id: 'class',
    number: '01',
    title: 'Class',
    shortTitle: 'Class',
    keyMeaning: 'Blueprint of objects',
    groupLabel: 'Core OOP Concepts',
    bullets: [
      'A class is a blueprint or template from which objects are created.',
      'It groups variables (data members) and functions (member functions) together.',
      'A class by itself does NOT occupy runtime memory.',
    ],
    exampleSummary:
      'Student is a class containing rollNo, name, course and functions like calculate_attendance() and find_result().',
    code: {
      cpp: {
        label: 'C++',
        lines: [
          'class Student {',
          'public:',
          '  int rollNo;',
          '  string name;',
          '  string course;',
          '  void calculate_attendance() { /* ... */ }',
          '  void find_result() { /* ... */ }',
          '};',
        ],
      },
      java: {
        label: 'Java',
        lines: [
          'class Student {',
          '  int rollNo;',
          '  String name;',
          '  String course;',
          '  void calculateAttendance() { /* ... */ }',
          '  void findResult() { /* ... */ }',
          '}',
        ],
      },
    },
    quiz: {
      question: 'Does defining a class Student without creating any objects occupy RAM for student fields?',
      options: [
        'Yes, it immediately allocates memory for 1 student',
        'No, a class is just a blueprint and does not occupy object memory',
        'Only if it contains functions',
      ],
      correctIndex: 1,
      explanation:
        'A class is only a logical template; memory is allocated only when you create an Object from that class.',
    },
  },
  {
    id: 'object',
    number: '02',
    title: 'Object',
    shortTitle: 'Object',
    keyMeaning: 'Instance of a class',
    groupLabel: 'Core OOP Concepts',
    bullets: [
      'An object is a real-world entity with attributes, behaviour, and a unique identity.',
      'An object is a concrete instance of a class.',
      'Unlike a class, an object DOES occupy memory and is used to access class members.',
    ],
    exampleSummary:
      'Dog is an object of the Animal class with attributes (ID, name, breed, age, colour) and behaviours (eat(), run(), bark()).',
    code: {
      cpp: {
        label: 'C++',
        lines: [
          'class Animal {',
          'public:',
          '  int id;',
          '  string name, breed, colour;',
          '  int age;',
          '  void eat() {}',
          '  void run() {}',
          '  void bark() {}',
          '};',
          'Animal dog; // Object occupies memory',
        ],
      },
      java: {
        label: 'Java',
        lines: [
          'class Animal {',
          '  int id;',
          '  String name, breed, colour;',
          '  int age;',
          '  void eat() {}',
          '  void run() {}',
          '  void bark() {}',
          '}',
          'Animal dog = new Animal(); // Object occupies memory',
        ],
      },
    },
    quiz: {
      question: 'Which three things characterize every Object?',
      options: [
        'Attributes (state), Behaviour (methods), and Unique Identity',
        'Only private functions',
        'Zero memory usage and static types',
      ],
      correctIndex: 0,
      explanation:
        'An object is an instance in memory with its own data attributes, methods it can perform, and a unique identity.',
    },
  },
  {
    id: 'encapsulation',
    number: '03',
    title: 'Encapsulation',
    shortTitle: 'Encapsulation',
    keyMeaning: 'Wrapping data and functions',
    groupLabel: 'Core OOP Concepts',
    bullets: [
      'Encapsulation wraps data members and member functions into one single unit called a class.',
      'Sensitive data is marked private so it cannot be modified directly from outside.',
      'Data is accessed safely through controlled public methods of the class.',
    ],
    exampleSummary:
      'Student wraps private rollNo & name inside the class and exposes public set_data(), view_data(), and find_result().',
    code: {
      cpp: {
        label: 'C++',
        lines: [
          'class Student {',
          'private:',
          '  int rollNo;',
          '  string name;',
          'public:',
          '  void set_data(int r, string n) { rollNo = r; name = n; }',
          '  void view_data() { /* display */ }',
          '  void find_result() { /* compute */ }',
          '};',
        ],
      },
      java: {
        label: 'Java',
        lines: [
          'class Student {',
          '  private int rollNo;',
          '  private String name;',
          '  public void setData(int r, String n) { rollNo = r; name = n; }',
          '  public void viewData() { /* display */ }',
          '  public void findResult() { /* compute */ }',
          '}',
        ],
      },
    },
    quiz: {
      question: 'In the Student class, how should outside code update private rollNo and name?',
      options: [
        'By writing s.rollNo = 10 directly',
        'By calling public methods like set_data()',
        'Private members can never be updated at all',
      ],
      correctIndex: 1,
      explanation:
        'Encapsulation hides private fields from direct outside access and routes updates through safe public methods.',
    },
  },
  {
    id: 'abstraction',
    number: '04',
    title: 'Data Abstraction',
    shortTitle: 'Data Abstraction',
    keyMeaning: 'Hiding implementation details',
    groupLabel: 'Core OOP Concepts',
    bullets: [
      'Data abstraction shows only essential information and hides unnecessary internal details.',
      'It cleanly separates the public interface ("what it does") from the implementation ("how it works").',
      'Private helper details stay hidden inside the class.',
    ],
    exampleSummary:
      'Calling sort() sorts a list of values without requiring you to know whether QuickSort or MergeSort runs internally.',
    code: {
      cpp: {
        label: 'C++',
        lines: [
          'class Sorter {',
          'private:',
          '  void quickSort(int arr[], int n) { /* hidden steps */ }',
          'public:',
          '  void sort(int arr[], int n) { quickSort(arr, n); }',
          '};',
        ],
      },
      java: {
        label: 'Java',
        lines: [
          'interface Sorter {',
          '  void sort(int[] arr); // Only essential interface shown',
          '}',
          'class FastSorter implements Sorter {',
          '  public void sort(int[] arr) { /* hidden algorithm */ }',
          '}',
        ],
      },
    },
    quiz: {
      question: 'Why is a sort() function a classic example of Data Abstraction?',
      options: [
        'It prints every step of the algorithm on screen',
        'It gives you a simple sort() call while hiding the internal sorting algorithm',
        'It prevents arrays from storing numbers',
      ],
      correctIndex: 1,
      explanation:
        'Abstraction lets you rely on what sort() accomplishes without needing to understand or manage its internal implementation.',
    },
  },
  {
    id: 'inheritance',
    number: '05',
    title: 'Inheritance & Its 5 Types',
    shortTitle: 'Inheritance',
    keyMeaning: 'Reusing properties of another class',
    groupLabel: 'Core OOP Concepts',
    bullets: [
      'Inheritance derives a new class (Derived/Child/Sub) from an existing class (Base/Parent/Super).',
      'It promotes code reusability by letting child classes inherit existing properties and methods.',
      'Five main forms: Single, Multiple, Multilevel, Hierarchical, and Hybrid inheritance.',
    ],
    exampleSummary:
      'Dog inherits from Animal (Single); Child inherits from Father + Mother (Multiple); A → B → C (Multilevel); Animal → Dog, Cat, Tiger (Hierarchical).',
    code: {
      cpp: {
        label: 'C++',
        lines: [
          'class Animal { public: void eat() {} };',
          'class Dog : public Animal { // Single Inheritance',
          'public: void bark() {}',
          '};',
          '// C++ also supports Multiple: class C : public A, public B {};',
        ],
      },
      java: {
        label: 'Java',
        lines: [
          'class Animal { void eat() {} }',
          'class Dog extends Animal { // Single Inheritance',
          '  void bark() {}',
          '}',
          '// Java uses interfaces for Multiple: class C implements A, B {}',
        ],
      },
    },
    quiz: {
      question: 'Which type of inheritance has one Base class inherited by multiple Derived classes (Animal → Dog, Cat, Tiger)?',
      options: [
        'Multilevel Inheritance',
        'Hierarchical Inheritance',
        'Single Inheritance',
      ],
      correctIndex: 1,
      explanation:
        'Hierarchical Inheritance occurs when two or more child classes (Dog, Cat, Tiger) inherit from one shared parent class (Animal).',
    },
  },
  {
    id: 'polymorphism',
    number: '06',
    title: 'Polymorphism',
    shortTitle: 'Polymorphism',
    keyMeaning: 'One name, multiple forms',
    groupLabel: 'Core OOP Concepts',
    bullets: [
      'Polymorphism is a Greek word meaning "the ability to take more than one form".',
      'The exact same function name behaves differently depending on parameters or the object.',
      'Achieved via Function Overloading (compile time) and Method Overriding (runtime).',
    ],
    exampleSummary:
      'draw(Circle), draw(Box), and draw(Triangle) all share the function name draw(), yet each accepts a different shape and draws differently.',
    code: {
      cpp: {
        label: 'C++',
        lines: [
          'void draw(Circle c)   { /* draws circle */ }',
          'void draw(Box b)      { /* draws box */ }',
          'void draw(Triangle t) { /* draws triangle */ }',
          '',
          'draw(myCircle); // Same name, different parameter!',
        ],
      },
      java: {
        label: 'Java',
        lines: [
          'class Canvas {',
          '  void draw(Circle c)   { /* draws circle */ }',
          '  void draw(Box b)      { /* draws box */ }',
          '  void draw(Triangle t) { /* draws triangle */ }',
          '}',
        ],
      },
    },
    quiz: {
      question:
        'Having draw(Circle), draw(Box), and draw(Triangle) in the same class is an example of:',
      options: [
        'Function Overloading (Polymorphism)',
        'Encapsulation',
        'Message Blocking',
      ],
      correctIndex: 0,
      explanation:
        'Using the same function name with different parameter types is Function Overloading, a key form of Polymorphism.',
    },
  },
  {
    id: 'data-binding',
    number: '07',
    title: 'Data Binding (Early vs Late)',
    shortTitle: 'Data Binding',
    keyMeaning: 'Connecting function call to definition',
    groupLabel: 'Runtime & Design',
    bullets: [
      'Binding maps a function call in your code to the exact function definition that should run.',
      'Early Binding (Static): resolved at compile time via normal or overloaded functions — very fast.',
      'Late Binding (Dynamic): resolved at runtime via virtual/overridden functions on a base pointer or reference.',
    ],
    exampleSummary:
      'Calling an overloaded add() binds at compile time (Early), while calling a virtual draw() on a base Shape* pointer binds at runtime (Late).',
    code: {
      cpp: {
        label: 'C++',
        lines: [
          'int add(int a, int b);          // Early Binding',
          'double add(double a, double b); // Early Binding',
          '',
          'class Shape { public: virtual void draw() {} };',
          'Shape* s = new Circle();',
          's->draw(); // Late Binding (resolved at runtime!)',
        ],
      },
      java: {
        label: 'Java',
        lines: [
          'int add(int a, int b) { return a + b; }       // Static/Overload',
          'double add(double a, double b) { return a+b;} // Static/Overload',
          '',
          'Shape s = new Circle();',
          's.draw(); // Late Binding (resolved at runtime!)',
        ],
      },
    },
    quiz: {
      question: 'When is Late Binding (Dynamic Binding) resolved?',
      options: [
        'While typing code in the editor',
        'At compile time before the program runs',
        'At runtime based on the actual object',
      ],
      correctIndex: 2,
      explanation:
        'Late Binding waits until runtime to inspect the actual object and connect the call to the matching overridden method.',
    },
  },
  {
    id: 'message-passing',
    number: '08',
    title: 'Message Passing',
    shortTitle: 'Message Passing',
    keyMeaning: 'Communication between objects',
    groupLabel: 'Runtime & Design',
    bullets: [
      'Objects communicate with one another by sending and receiving messages.',
      'A message call specifies three parts: the Object name, the Function name (message), and the Information (arguments).',
      'Keeps objects modular—one object simply asks another object to perform work.',
    ],
    exampleSummary:
      'In emp.find_salary(name): "emp" is the Object, "find_salary()" is the Message, and "name" is the Information sent.',
    code: {
      cpp: {
        label: 'C++',
        lines: [
          'class Employee {',
          'public:',
          '  void find_salary(string name) { /* compute */ }',
          '};',
          'int main() {',
          '  Employee emp;',
          '  emp.find_salary("Ananya"); // Object.Message(Info)',
          '}',
        ],
      },
      java: {
        label: 'Java',
        lines: [
          'class Employee {',
          '  void findSalary(String name) { /* compute */ }',
          '}',
          'Employee emp = new Employee();',
          'emp.findSalary("Ananya"); // Object.Message(Info)',
        ],
      },
    },
    quiz: {
      question: 'In the call emp.find_salary(name), which part is the "Message"?',
      options: ['emp', 'find_salary()', 'name'],
      correctIndex: 1,
      explanation:
        'emp is the receiving Object, find_salary() is the Message (method), and name is the Information passed along.',
    },
  },
];
