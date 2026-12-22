// Reviewed CS102 PDF edition. IDs and page references match the practice bank.
window.CS102Final = {
  "data": {
    "P01": {
      "id": "P01",
      "type": "P",
      "chapter": 5,
      "page": 5,
      "source": "Final · 5",
      "why": "Return the product of three factors. A negative input must produce a negative cube.",
      "prompt": "Read one real number. Write a function named `cube` that takes a float argument and returns its cube as a float. Print the returned value in main.",
      "title": "Cube of a number",
      "answer": "#include <iostream>\nusing namespace std;\n\nfloat cube(float n) { return n * n * n; }\n\nint main() {\n  float n;\n  cin >> n;\n  cout << cube(n);\n  return 0;\n}",
      "input": "-2",
      "output": "-8"
    },
    "P02": {
      "id": "P02",
      "type": "P",
      "chapter": 8,
      "page": 5,
      "source": "Final · 6",
      "why": "Use two strict comparisons. An unconditional else after the positive test would incorrectly count zero as negative.",
      "prompt": "Read ten integers into an array. Print the number of positive entries, then the number of negative entries. Do not count zeros.",
      "title": "Counting signs",
      "answer": "#include <iostream>\nusing namespace std;\n\nint main() {\n  int a[10], p = 0, n = 0;\n  for (int i = 0; i < 10; i++) {\n    cin >> a[i];\n    if (a[i] > 0)\n      p++;\n    else if (a[i] < 0)\n      n++;\n  }\n  cout << p << \" \" << n;\n  return 0;\n}",
      "input": "0 1 -2 3 0 5 6 -7 8 0",
      "output": "5 2"
    },
    "P03": {
      "id": "P03",
      "type": "P",
      "chapter": 5,
      "page": 5,
      "source": "Lab 6 · Ex. 2",
      "why": "The function reads and prints the values itself. Its return type is void because the caller needs no result.",
      "prompt": "Read two integers and print their sum inside a void function named `sum`. Call the function from main.",
      "title": "A sum with no return value",
      "answer": "#include <iostream>\nusing namespace std;\n\nvoid sum() {\n  int a, b;\n  cin >> a >> b;\n  cout << a + b;\n}\n\nint main() {\n  sum();\n  return 0;\n}",
      "input": "4 -6",
      "output": "-2"
    },
    "P04": {
      "id": "P04",
      "type": "P",
      "chapter": 5,
      "page": 5,
      "source": "Lab 6 · Ex. 3",
      "why": "Compare the first number with both others. If it fails either test, take the smaller of the remaining two. Equal minima work too.",
      "prompt": "Read three integers. Write an integer function named `min` that returns the smallest value. Print it in main.",
      "title": "Minimum of three",
      "answer": "#include <iostream>\nusing namespace std;\n\nint min(int a, int b, int c) {\n  if (a <= b && a <= c) return a;\n  return b < c ? b : c;\n}\n\nint main() {\n  int a, b, c;\n  cin >> a >> b >> c;\n  cout << ::min(a, b, c);\n  return 0;\n}",
      "input": "4 1 1",
      "output": "1"
    },
    "P05": {
      "id": "P05",
      "type": "P",
      "chapter": 5,
      "page": 5,
      "source": "Based on Lab 6 · Ex. 5",
      "why": "Start at zero and include the upper bound. When n is 1, the loop must run exactly once.",
      "prompt": "Read an integer n from 1 to 100. Use a function named `sum` with return type float to calculate the sum from 1 through n, inclusive. Print its result.",
      "title": "Sum up to a limit",
      "answer": "#include <iostream>\nusing namespace std;\n\nfloat sum(int n) {\n  float s = 0;\n  for (int i = 1; i <= n; i++) s += i;\n  return s;\n}\n\nint main() {\n  int n;\n  cin >> n;\n  cout << sum(n);\n  return 0;\n}",
      "input": "5",
      "output": "15"
    },
    "P06": {
      "id": "P06",
      "type": "P",
      "chapter": 8,
      "page": 6,
      "source": "Lab 8 · Ex. 5",
      "why": "Keep the total as a float. Dividing an integer total by 10 before converting it would lose a fractional part.",
      "prompt": "Read ten values into a float array. Write a function that accepts the array and returns the arithmetic mean. Print the result.",
      "title": "Mean of ten readings",
      "answer": "#include <iostream>\nusing namespace std;\n\nfloat average(float a[]) {\n  float s = 0;\n  for (int i = 0; i < 10; i++) s += a[i];\n  return s / 10;\n}\n\nint main() {\n  float a[10];\n  for (int i = 0; i < 10; i++) cin >> a[i];\n  cout << average(a);\n  return 0;\n}",
      "input": "1 2 3 4 5 6 7 8 9 10",
      "output": "5.5"
    },
    "P07": {
      "id": "P07",
      "type": "P",
      "chapter": 5,
      "page": 6,
      "source": "Based on Lab 7B · Ex. 6",
      "why": "The first call uses both defaults. The second supplies only the length. The third replaces both default dimensions.",
      "prompt": "Write a function that returns a rectangle’s area with default length 4 and width 2. Read a length and a width, then print the results of calling it with no arguments, the first input only, and both inputs.",
      "title": "Rectangle with defaults",
      "answer": "#include <iostream>\nusing namespace std;\n\nfloat area(float length = 4, float width = 2) {\n  return length * width;\n}\n\nint main() {\n  float length, width;\n  cin >> length >> width;\n  cout << area() << \" \" << area(length) << \" \"\n       << area(length, width);\n  return 0;\n}",
      "input": "3 5",
      "output": "8 6 15"
    },
    "P08": {
      "id": "P08",
      "type": "P",
      "chapter": 6,
      "page": 6,
      "source": "Lab 7A · Ex. 5",
      "why": "Both parameters refer to the caller’s variables. Save a before overwriting it or the second assignment will lose its old value.",
      "prompt": "Read two integers. Exchange their values using a function named `swap` with reference parameters. Print both integers after the call.",
      "title": "Swap by reference",
      "answer": "#include <iostream>\nusing namespace std;\n\nvoid swap(int &a, int &b) {\n  int t = a;\n  a = b;\n  b = t;\n}\n\nint main() {\n  int a, b;\n  cin >> a >> b;\n  ::swap(a, b);\n  cout << a << \" \" << b;\n  return 0;\n}",
      "input": "3 8",
      "output": "8 3"
    },
    "P09": {
      "id": "P09",
      "type": "P",
      "chapter": 7,
      "page": 6,
      "source": "Lab 7A · Ex. 5",
      "why": "Pass the two addresses and dereference them inside the function. Swapping only the local pointers would leave both input integers unchanged.",
      "prompt": "Read two integers. Use a pointer-based swap function to exchange their values. Print the result.",
      "title": "Swap through pointers",
      "answer": "#include <iostream>\nusing namespace std;\n\nvoid swap(int *a, int *b) {\n  int t = *a;\n  *a = *b;\n  *b = t;\n}\n\nint main() {\n  int a, b;\n  cin >> a >> b;\n  swap(&a, &b);\n  cout << a << \" \" << b;\n  return 0;\n}",
      "input": "5 -1",
      "output": "-1 5"
    },
    "P10": {
      "id": "P10",
      "type": "P",
      "chapter": 8,
      "page": 6,
      "source": "Based on Lab 8 · Ex. 6",
      "why": "Return as soon as one element matches. This preserves the first index when the key occurs twice. Return -1 only after the entire scan.",
      "prompt": "Use void functions `fillArr` and `printArr` for a five-integer array. Read the array and a key. Let `searchArr` return the first matching index or -1 if absent. Print the elements and then the index or -1.",
      "title": "Find the first match",
      "answer": "#include <iostream>\nusing namespace std;\n\nvoid fillArr(int a[]) {\n  for (int i = 0; i < 5; i++) cin >> a[i];\n}\n\nvoid printArr(int a[]) {\n  for (int i = 0; i < 5; i++) cout << a[i] << \" \";\n}\n\nint searchArr(int a[], int k) {\n  for (int i = 0; i < 5; i++)\n    if (a[i] == k) return i;\n  return -1;\n}\n\nint main() {\n  int a[5], k;\n  fillArr(a);\n  cin >> k;\n  printArr(a);\n  cout << searchArr(a, k);\n  return 0;\n}",
      "input": "2 4 1 4 7 4",
      "output": "2 4 1 4 7 1"
    },
    "P11": {
      "id": "P11",
      "type": "P",
      "chapter": 4,
      "page": 7,
      "source": "L5 p.15",
      "why": "Reset the counter to 1 before each new loop. Place a newline between sequences and no spaces between the digits.",
      "prompt": "Print the numbers 1 through 4 using a for loop, then a while loop, then a do...while loop. Put each sequence on its own line without spaces.",
      "title": "Three loops, one sequence",
      "answer": "#include <iostream>\nusing namespace std;\n\nint main() {\n  for (int i = 1; i <= 4; i++) cout << i;\n  cout << endl;\n  int i = 1;\n  while (i <= 4) cout << i++;\n  cout << endl;\n  i = 1;\n  do { cout << i++; } while (i <= 4);\n  return 0;\n}",
      "input": "",
      "output": "1234\n1234\n1234"
    },
    "P12": {
      "id": "P12",
      "type": "P",
      "chapter": 4,
      "page": 7,
      "source": "L5 p.19",
      "why": "Start at 1 and add 2. The inclusive upper bound keeps 9 in the output.",
      "prompt": "Print the odd numbers from 1 through 9 using a while loop.",
      "title": "Odd numbers",
      "answer": "#include <iostream>\nusing namespace std;\n\nint main() {\n  int i = 1;\n  while (i <= 9) {\n    cout << i << \" \";\n    i += 2;\n  }\n  return 0;\n}",
      "input": "",
      "output": "1 3 5 7 9"
    },
    "P13": {
      "id": "P13",
      "type": "P",
      "chapter": 4,
      "page": 7,
      "source": "L5 p.23",
      "why": "The first pass prints 2 before testing the next candidate. After 8, the next candidate is 10 and the loop ends.",
      "prompt": "Print the even numbers between 1 and 9 using a do...while loop.",
      "title": "Even numbers",
      "answer": "#include <iostream>\nusing namespace std;\n\nint main() {\n  int i = 2;\n  do {\n    cout << i << \" \";\n    i += 2;\n  } while (i <= 9);\n  return 0;\n}",
      "input": "",
      "output": "2 4 6 8"
    },
    "P14": {
      "id": "P14",
      "type": "P",
      "chapter": 4,
      "page": 7,
      "source": "L5 p.27",
      "why": "Begin at 9 and subtract 2. The next value after 3 is 1, which is below the lower bound.",
      "prompt": "Print the odd numbers in descending order within the range 2 through 9 using a for loop.",
      "title": "Counting down",
      "answer": "#include <iostream>\nusing namespace std;\n\nint main() {\n  for (int i = 9; i >= 2; i -= 2) cout << i << \" \";\n  return 0;\n}",
      "input": "",
      "output": "9 7 5 3"
    },
    "P15": {
      "id": "P15",
      "type": "P",
      "chapter": 8,
      "page": 7,
      "source": "Based on Lab 8 · Ex. 2",
      "why": "Double each index to get the corresponding even value. Index 24 holds 48. Including 50 would require 26 slots.",
      "prompt": "Declare an integer array named `num` of size 25. Store consecutive even numbers starting at zero. Print all 25 elements.",
      "title": "An array of even values",
      "answer": "#include <iostream>\nusing namespace std;\n\nint main() {\n  int num[25];\n  for (int i = 0; i < 25; i++) num[i] = 2 * i;\n  for (int i = 0; i < 25; i++) cout << num[i] << \" \";\n  return 0;\n}",
      "input": "",
      "output": "0 2 4 6 8 10 12 14 16 18 20 22 24 26 28 30 32 34 36 38 40 42 44 46 48"
    },
    "P16": {
      "id": "P16",
      "type": "P",
      "chapter": 5,
      "page": 8,
      "source": "Based on Sheet 8 · 7",
      "why": "The sum for zero is zero. Each positive call adds its own n to the sum for n - 1.",
      "prompt": "Read an integer n from 0 to 100. Write a recursive function that returns the sum of the integers from 1 through n. Use 0 for an empty sum. Print the result.",
      "title": "Recursive sum",
      "answer": "#include <iostream>\nusing namespace std;\n\nint func(int n) {\n  if (n == 0) return 0;\n  return n + func(n - 1);\n}\n\nint main() {\n  int n;\n  cin >> n;\n  cout << func(n);\n  return 0;\n}",
      "input": "4",
      "output": "10"
    },
    "P17": {
      "id": "P17",
      "type": "P",
      "chapter": 5,
      "page": 8,
      "source": "Based on Sheet 8 · 11",
      "why": "Subtract 2 each time. An odd input eventually reaches -1, so the stopping test must also handle negative values.",
      "prompt": "Read an integer n from 1 to 100. Use recursion to add n, n - 2, n - 4 and so on, stopping before the first nonpositive term. Print the sum.",
      "title": "Alternating terms",
      "answer": "#include <iostream>\nusing namespace std;\n\nint add(int n) {\n  if (n <= 0) return 0;\n  return n + add(n - 2);\n}\n\nint main() {\n  int n;\n  cin >> n;\n  cout << add(n);\n  return 0;\n}",
      "input": "3",
      "output": "4"
    },
    "P18": {
      "id": "P18",
      "type": "P",
      "chapter": 5,
      "page": 8,
      "source": "Based on L7 pp.36-38",
      "why": "Use 1 for the base case. Returning zero in the base case would make every product zero.",
      "prompt": "Read an integer n from 0 to 10. Compute and print its factorial recursively. Use 0! = 1.",
      "title": "Factorial",
      "answer": "#include <iostream>\nusing namespace std;\n\nint fact(int n) {\n  if (n == 0) return 1;\n  return n * fact(n - 1);\n}\n\nint main() {\n  int n;\n  cin >> n;\n  cout << fact(n);\n  return 0;\n}",
      "input": "0",
      "output": "1"
    },
    "P19": {
      "id": "P19",
      "type": "P",
      "chapter": 8,
      "page": 8,
      "source": "Based on Sheet 8 · 25",
      "why": "The last valid index in a prefix of length n is n - 1. Add that element to the sum of a prefix one element shorter.",
      "prompt": "Read five integers. Use a recursive function arraySum to return their sum and print it.",
      "title": "Recursive array total",
      "answer": "#include <iostream>\nusing namespace std;\n\nint arraySum(int a[], int n) {\n  if (n == 0) return 0;\n  return a[n - 1] + arraySum(a, n - 1);\n}\n\nint main() {\n  int a[5];\n  for (int i = 0; i < 5; i++) cin >> a[i];\n  cout << arraySum(a, 5);\n  return 0;\n}",
      "input": "1 4 2 3 5",
      "output": "15"
    },
    "P20": {
      "id": "P20",
      "type": "P",
      "chapter": 5,
      "page": 8,
      "source": "Based on Sheet 7 · 8",
      "why": "Square the two lengths separately, add the squares and take one square root of the total.",
      "prompt": "Read two positive lengths a and b. Use `pow` and `sqrt` to print the square root of the sum of their squares.",
      "title": "Length of the hypotenuse",
      "answer": "#include <iostream>\n#include <cmath>\nusing namespace std;\n\nint main() {\n  double a, b;\n  cin >> a >> b;\n  cout << sqrt(pow(a, 2) + pow(b, 2));\n  return 0;\n}",
      "input": "3 4",
      "output": "5"
    },
    "P21": {
      "id": "P21",
      "type": "P",
      "chapter": 5,
      "page": 9,
      "source": "Based on Lab 6 · Ex. 4",
      "why": "For an input between 5 and 6, floor rounds down and ceil rounds up. The nearest integer to 5.1 is 5.",
      "prompt": "Read one real number. Use `floor`, `ceil` and `round` to print its floor, ceiling and nearest integer, in that order.",
      "title": "Three rounding functions",
      "answer": "#include <iostream>\n#include <cmath>\nusing namespace std;\n\nint main() {\n  double x;\n  cin >> x;\n  cout << floor(x) << \" \" << ceil(x) << \" \"\n       << round(x);\n  return 0;\n}",
      "input": "5.1",
      "output": "5 6 5"
    },
    "P22": {
      "id": "P22",
      "type": "P",
      "chapter": 5,
      "page": 9,
      "source": "Based on Lab 6 · Ex. 6",
      "why": "Keep the first three operations integral. Pass floating operands to division so a result such as 2.5 keeps its fractional part.",
      "prompt": "Read two integers. The second is nonzero. Declare prototypes for four functions that add, subtract, multiply and divide. Print the four results in order, keeping the fractional part of the quotient.",
      "title": "Four arithmetic functions",
      "answer": "#include <iostream>\nusing namespace std;\n\nint add(int, int);\nint sub(int, int);\nint mul(int, int);\nfloat divide(float, float);\nint main() {\n  int a, b;\n  cin >> a >> b;\n  cout << add(a, b) << \" \" << sub(a, b) << \" \"\n       << mul(a, b) << \" \" << divide(a, b);\n  return 0;\n}\n\nint add(int a, int b) { return a + b; }\n\nint sub(int a, int b) { return a - b; }\n\nint mul(int a, int b) { return a * b; }\n\nfloat divide(float a, float b) { return a / b; }",
      "input": "5 2",
      "output": "7 3 10 2.5"
    },
    "P23": {
      "id": "P23",
      "type": "P",
      "chapter": 2,
      "page": 9,
      "source": "Based on L2 p.34 · Exam 1, 21",
      "why": "The quotient counts whole groups. Check that quotient times divisor plus remainder gives the original dividend.",
      "prompt": "Read two positive integers. Print the integer quotient and remainder of dividing the first by the second.",
      "title": "Quotient and remainder",
      "answer": "#include <iostream>\nusing namespace std;\n\nint main() {\n  int a, b;\n  cin >> a >> b;\n  cout << a / b << \" \" << a % b;\n  return 0;\n}",
      "input": "10 3",
      "output": "3 1"
    },
    "P24": {
      "id": "P24",
      "type": "P",
      "chapter": 3,
      "page": 9,
      "source": "Based on Sheet 3 · 9 and Lab 6 · Ex. 6",
      "why": "Each recognized case prints one result and stops at break. The default handles any other operator.",
      "prompt": "Read two integers followed by an operator. Use `switch` to print the sum, difference or product for `+`, `-` or `*`. Print `Invalid` for any other operator.",
      "title": "Select an operation",
      "answer": "#include <iostream>\nusing namespace std;\n\nint main() {\n  int a, b;\n  char op;\n  cin >> a >> b >> op;\n  switch (op) {\n  case '+':\n    cout << a + b;\n    break;\n  case '-':\n    cout << a - b;\n    break;\n  case '*':\n    cout << a * b;\n    break;\n  default:\n    cout << \"Invalid\";\n  }\n  return 0;\n}",
      "input": "7 4 -",
      "output": "3"
    },
    "P25": {
      "id": "P25",
      "type": "P",
      "chapter": 4,
      "page": 9,
      "source": "Based on Quiz 1 V2 · 2a.2",
      "why": "Start at 2 and step by 2. A limit of 1 gives zero because the first loop test already fails.",
      "prompt": "Read an integer n from 1 to 100. Use a for loop to sum the even integers from 1 through n. Print the total.",
      "title": "Sum of even integers",
      "answer": "#include <iostream>\nusing namespace std;\n\nint main() {\n  int n, s = 0;\n  cin >> n;\n  for (int i = 2; i <= n; i += 2) s += i;\n  cout << s;\n  return 0;\n}",
      "input": "7",
      "output": "12"
    },
    "P26": {
      "id": "P26",
      "type": "P",
      "chapter": 4,
      "page": 10,
      "source": "Based on Sheet 6 p.1 · Quiz 1 V1, 3a.1",
      "why": "Row i needs exactly i stars. End the line only after the inner loop finishes, so all stars in a row stay together.",
      "prompt": "Read a positive row count n. Use nested loops to print a triangle with one star on row 1, two on row 2 and so on through row n.",
      "title": "A triangle of stars",
      "answer": "#include <iostream>\nusing namespace std;\n\nint main() {\n  int n;\n  cin >> n;\n  for (int i = 1; i <= n; i++) {\n    for (int j = 0; j < i; j++) cout << \"*\";\n    cout << endl;\n  }\n  return 0;\n}",
      "input": "3",
      "output": "*\n**\n***"
    },
    "P27": {
      "id": "P27",
      "type": "P",
      "chapter": 8,
      "page": 10,
      "source": "Based on L9 p.6 · Lab 6, Ex. 3",
      "why": "Start with the first element and scan the other four. Starting with zero gives a wrong minimum for all-positive data.",
      "prompt": "Read five integers into an array. Find and print the smallest element using a loop.",
      "title": "Minimum in an array",
      "answer": "#include <iostream>\nusing namespace std;\n\nint main() {\n  int a[5];\n  for (int i = 0; i < 5; i++) cin >> a[i];\n  int m = a[0];\n  for (int i = 1; i < 5; i++)\n    if (a[i] < m) m = a[i];\n  cout << m;\n  return 0;\n}",
      "input": "9 3 6 1 8",
      "output": "1"
    },
    "P28": {
      "id": "P28",
      "type": "P",
      "chapter": 7,
      "page": 10,
      "source": "Based on L7 p.13 · Final, 5",
      "why": "Read the original value through the pointer three times before storing the product back in the same object.",
      "prompt": "Read an integer from -100 to 100. Pass its address to a void function that replaces it with its cube. Print the updated integer.",
      "title": "Cube through a pointer",
      "answer": "#include <iostream>\nusing namespace std;\n\nvoid cube(int *p) { *p = (*p) * (*p) * (*p); }\n\nint main() {\n  int n;\n  cin >> n;\n  cube(&n);\n  cout << n;\n  return 0;\n}",
      "input": "-3",
      "output": "-27"
    },
    "P29": {
      "id": "P29",
      "type": "P",
      "chapter": 9,
      "page": 10,
      "source": "Based on L10 p.6 · Lab 7B, Ex. 6",
      "why": "The two dimensions belong to one structure object. Access both members with the dot operator and multiply them.",
      "prompt": "Define a structure named `Rectangle` with length and width as float members. Read both dimensions into one object and print its area.",
      "title": "Rectangle members",
      "answer": "#include <iostream>\nusing namespace std;\n\nstruct Rectangle {\n  float length, width;\n};\nint main() {\n  Rectangle r;\n  cin >> r.length >> r.width;\n  cout << r.length * r.width;\n  return 0;\n}",
      "input": "2.5 4",
      "output": "10"
    },
    "P30": {
      "id": "P30",
      "type": "P",
      "chapter": 9,
      "page": 10,
      "source": "Based on L10 p.6 · Summary 10 p.1",
      "why": "The two fields have different types. Read age first, then print the salary before the age as requested.",
      "prompt": "Define a Person structure with an integer age and a float salary. Read the two fields and print salary followed by age.",
      "title": "A person record",
      "answer": "#include <iostream>\nusing namespace std;\n\nstruct Person {\n  int age;\n  float salary;\n};\nint main() {\n  Person p;\n  cin >> p.age >> p.salary;\n  cout << p.salary << \" \" << p.age;\n  return 0;\n}",
      "input": "20 1250",
      "output": "1250 20"
    },
    "O001": {
      "id": "O001",
      "type": "O",
      "chapter": 1,
      "page": 11,
      "source": "Quiz 1 V1 · 3a.1",
      "why": "Each newline starts a new row. The rows contain one through five stars.",
      "prompt": "Find the output",
      "code": "cout << \"*\\n**\\n***\\n****\\n*****\" << endl;",
      "answer": "*\n**\n***\n****\n*****"
    },
    "O002": {
      "id": "O002",
      "type": "O",
      "chapter": 1,
      "page": 11,
      "source": "L11 p.6",
      "why": "The newline after CS101 moves the second course code to the next line.",
      "prompt": "Find the output",
      "code": "cout << \"CS101\" << \"\\n\";\ncout << \"CS102\";",
      "answer": "CS101\nCS102"
    },
    "O003": {
      "id": "O003",
      "type": "O",
      "chapter": 1,
      "page": 11,
      "source": "Based on L2 pp.8-10",
      "why": "The text before the closing quote prints literally. The expression after it adds 2 and 3.",
      "prompt": "Find the output",
      "code": "cout << \"2 + 3 = \" << 2 + 3;",
      "answer": "2 + 3 = 5"
    },
    "O004": {
      "id": "O004",
      "type": "O",
      "chapter": 1,
      "page": 11,
      "source": "Based on L11 p.29",
      "why": "Both letters are in single quotes. The two character literals print directly, with no space.",
      "prompt": "Find the output",
      "code": "char x = 3, y = 4;\ncout << 'x' << 'y';",
      "answer": "xy"
    },
    "O005": {
      "id": "O005",
      "type": "O",
      "chapter": 1,
      "page": 11,
      "source": "L11 p.12",
      "why": "Each row ends in a tab followed by a newline. The key omits the trailing tabs.",
      "prompt": "Find the output",
      "code": "cout << \"***\\t\\n***\\t\\n***\\t\\n\";",
      "answer": "***\n***\n***"
    },
    "O006": {
      "id": "O006",
      "type": "O",
      "chapter": 2,
      "page": 12,
      "source": "L11 p.8",
      "why": "Print 3. Postfix prints 3 again and leaves 4. Prefix raises 4 to 5 before printing.",
      "prompt": "Find the output",
      "code": "int x = 3;\ncout << x;\ncout << x++;\ncout << ++x;",
      "answer": "335"
    },
    "O007": {
      "id": "O007",
      "type": "O",
      "chapter": 2,
      "page": 12,
      "source": "L11 p.9",
      "why": "The first insertion prints 3 and changes x to 4. The second prints 4 + 4.",
      "prompt": "Find the output",
      "code": "int x = 3, y = 4;\ncout << x++;\ncout << x + y;",
      "answer": "38"
    },
    "O008": {
      "id": "O008",
      "type": "O",
      "chapter": 3,
      "page": 12,
      "source": "Based on L2 pp.41-46",
      "why": "With normal stream settings, true prints as 1 and false as 0.",
      "prompt": "Find the output",
      "code": "cout << (5 > 3) << \" \" << (5 == 3);",
      "answer": "1 0"
    },
    "O009": {
      "id": "O009",
      "type": "O",
      "chapter": 2,
      "page": 12,
      "source": "Based on L2 p.34",
      "why": "The integer operands give 7 / 2 = 3. Converting the result to double cannot restore the fraction.",
      "prompt": "Find the output",
      "code": "int a = 7, b = 2;\ndouble c = a / b;\ncout << c;",
      "answer": "3"
    },
    "O010": {
      "id": "O010",
      "type": "O",
      "chapter": 2,
      "page": 12,
      "source": "Quiz 1 V1 · 3a.2",
      "why": "The first print gives 4. Prefix decrements to 3, and postfix prints 3 before reducing y to 2.",
      "prompt": "Find the output",
      "code": "int y = 4;\ncout << y;\ncout << --y;\ncout << y--;",
      "answer": "433"
    },
    "O011": {
      "id": "O011",
      "type": "O",
      "chapter": 2,
      "page": 13,
      "source": "Based on Final · 4a.2",
      "why": "Integer division gives 33 / 5 = 6. The remainder of 6 divided by 2 is 0.",
      "prompt": "Find the output",
      "code": "int x = 30;\nx = (x + 3) / 5 % 2;\ncout << x;",
      "answer": "0"
    },
    "O012": {
      "id": "O012",
      "type": "O",
      "chapter": 2,
      "page": 13,
      "source": "Based on Final · 4a.3",
      "why": "The inner quotient is 9. Multiply 27 by 12.",
      "prompt": "Find the output",
      "code": "cout << (3 * 9 * (3 + (9 * 3 / 3)));",
      "answer": "324"
    },
    "O013": {
      "id": "O013",
      "type": "O",
      "chapter": 2,
      "page": 13,
      "source": "Based on Quiz 1 V2 · 3b",
      "why": "The inner product and division give 2. Multiply 6 by the resulting sum of 5.",
      "prompt": "Find the output",
      "code": "cout << 3 * 2 * (3 + (2 * 3 / 3));",
      "answer": "30"
    },
    "O014": {
      "id": "O014",
      "type": "O",
      "chapter": 2,
      "page": 13,
      "source": "Based on L2 p.38",
      "why": "Division and multiplication group left to right. The quotient 4 is doubled.",
      "prompt": "Find the output",
      "code": "cout << 18 / 4 * 2;",
      "answer": "8"
    },
    "O015": {
      "id": "O015",
      "type": "O",
      "chapter": 2,
      "page": 13,
      "source": "Based on L2 p.38",
      "why": "The parentheses make the divisor 8, so the integer quotient of 18 and 8 is 2.",
      "prompt": "Find the output",
      "code": "cout << 18 / (4 * 2);",
      "answer": "2"
    },
    "O016": {
      "id": "O016",
      "type": "O",
      "chapter": 2,
      "page": 14,
      "source": "Based on L2 p.38",
      "why": "The remainder is 3. Multiplication gives 9 before the addition of 8.",
      "prompt": "Find the output",
      "code": "cout << 8 + 7 % 4 * 3;",
      "answer": "17"
    },
    "O017": {
      "id": "O017",
      "type": "O",
      "chapter": 2,
      "page": 14,
      "source": "Based on L2 p.34",
      "why": "The first quotient is 2.5 and the second is 2. Their sum retains the fraction.",
      "prompt": "Find the output",
      "code": "cout << 5 / 2.0 + 5 / 2;",
      "answer": "4.5"
    },
    "O018": {
      "id": "O018",
      "type": "O",
      "chapter": 2,
      "page": 14,
      "source": "Based on Sheet 2 · 20",
      "why": "Multiply 6 by 2 first, then add 4. The value is 16, regardless of the answer letter on the sheet.",
      "prompt": "Find the output",
      "code": "int a = 4, b = 6;\ncout << a + b * 2;",
      "answer": "16"
    },
    "O019": {
      "id": "O019",
      "type": "O",
      "chapter": 2,
      "page": 14,
      "source": "L11 p.19",
      "why": "Prefix makes x equal to 6. Integer division gives 5 / 6 = 0, printed immediately after 6.",
      "prompt": "Find the output",
      "code": "int x = 5, quotient = 5;\nquotient /= ++x;\ncout << x << quotient;",
      "answer": "60"
    },
    "O020": {
      "id": "O020",
      "type": "O",
      "chapter": 2,
      "page": 14,
      "source": "L11 p.18",
      "why": "The divisor is the old value 5. The new x is 6 and the quotient is 1.",
      "prompt": "Find the output",
      "code": "int x = 5, pro = 5;\npro /= x++;\ncout << x << \" \" << pro;",
      "answer": "6 1"
    },
    "O021": {
      "id": "O021",
      "type": "O",
      "chapter": 2,
      "page": 15,
      "source": "Exam 1 · 21",
      "why": "Three groups of three leave one.",
      "prompt": "Find the output",
      "code": "int x = 10, y = 3;\ncout << x % y;",
      "answer": "1"
    },
    "O022": {
      "id": "O022",
      "type": "O",
      "chapter": 3,
      "page": 15,
      "source": "Exam 1 · 22",
      "why": "The unequal values select ++x. Only that operand executes, giving 6.",
      "prompt": "Find the output",
      "code": "int x = 5, y = 10;\ncout << (x != y ? ++x : y++);",
      "answer": "6"
    },
    "O023": {
      "id": "O023",
      "type": "O",
      "chapter": 2,
      "page": 15,
      "source": "Exam 1 · 23",
      "why": "The first decrement prints 6. Incrementing restores 7, which prints before the last increment.",
      "prompt": "Find the output",
      "code": "int a = 7;\ncout << --a;\n++a;\ncout << a++;",
      "answer": "67"
    },
    "O024": {
      "id": "O024",
      "type": "O",
      "chapter": 3,
      "page": 15,
      "source": "Exam 1 · 24",
      "why": "Execution enters case Q, then continues into case R. Its break prevents the default output.",
      "prompt": "Find the output",
      "code": "char oper = 'Q';\nswitch (oper) {\ncase 'U':\n  cout << \"A \";\n  break;\ncase 'Q':\n  cout << \"B \";\ncase 'R':\n  cout << \"C \";\n  break;\ndefault:\n  cout << \"F\";\n}",
      "answer": "B C"
    },
    "O025": {
      "id": "O025",
      "type": "O",
      "chapter": 3,
      "page": 15,
      "source": "Exam 1 · 25",
      "why": "The first comparison succeeds, so the second comparison is never reached.",
      "prompt": "Find the output",
      "code": "int x = 20;\nif (x > 10)\n  cout << \"X\";\nelse if (x > 15)\n  cout << \"Y\";",
      "answer": "X"
    },
    "O026": {
      "id": "O026",
      "type": "O",
      "chapter": 2,
      "page": 16,
      "source": "L11 p.17",
      "why": "The multiplier is 5. The updated x is 6 and the product is 25. No separator is printed.",
      "prompt": "Find the output",
      "code": "int x = 5, product = 5;\nproduct *= x++;\ncout << x << product;",
      "answer": "625"
    },
    "O027": {
      "id": "O027",
      "type": "O",
      "chapter": 2,
      "page": 16,
      "source": "Quiz 1 V2 · 3a.2",
      "why": "Prefix changes 3 to 4 before printing. Postfix prints 4 before changing x to 5, which prints last.",
      "prompt": "Find the output",
      "code": "int x = 3;\ncout << ++x << endl;\ncout << x++ << endl;\ncout << x;",
      "answer": "4\n4\n5"
    },
    "O028": {
      "id": "O028",
      "type": "O",
      "chapter": 3,
      "page": 16,
      "source": "Based on Quiz 1 V2 · 3a.3",
      "why": "The remainder is zero, so n receives k minus one. The expression leaves k unchanged.",
      "prompt": "Find the output",
      "code": "int n, k = 5;\nn = (100 % k ? k + 1 : k - 1);\ncout << \"n = \" << n << \" k = \" << k << endl;",
      "answer": "n = 4 k = 5"
    },
    "O029": {
      "id": "O029",
      "type": "O",
      "chapter": 2,
      "page": 16,
      "source": "Based on Final · 4a.1",
      "why": "In this version y receives the old x plus 1, giving 9. The postfix decrement leaves x at 7.",
      "prompt": "Find the output",
      "code": "int x = 8;\nint y = x-- + 2 * 3 / 6;\ncout << y << \" \" << x;",
      "answer": "9 7"
    },
    "O030": {
      "id": "O030",
      "type": "O",
      "chapter": 2,
      "page": 16,
      "source": "L11 p.14",
      "why": "The old y prints as 3. Its new value is 2, so x minus y gives 2.",
      "prompt": "Find the output",
      "code": "int x = 4, y = 3;\ncout << y--;\ncout << x - y;",
      "answer": "32"
    },
    "O031": {
      "id": "O031",
      "type": "O",
      "chapter": 3,
      "page": 17,
      "source": "L11 p.10",
      "why": "The condition is false. Only the first insertion is conditional, so the unchanged values add to 7.",
      "prompt": "Find the output",
      "code": "int x = 3, y = 4;\nif (x == y) cout << x++;\ncout << x + y;",
      "answer": "7"
    },
    "O032": {
      "id": "O032",
      "type": "O",
      "chapter": 3,
      "page": 17,
      "source": "L11 p.20",
      "why": "Assignment stores and yields 6. The following prefix increment prints 7 without a separator.",
      "prompt": "Find the output",
      "code": "int x = 5;\ncout << (x = 6);\ncout << ++x;",
      "answer": "67"
    },
    "O033": {
      "id": "O033",
      "type": "O",
      "chapter": 3,
      "page": 17,
      "source": "Based on L11 p.30",
      "why": "The character variables hold different values. The condition prevents both literals from printing.",
      "prompt": "Find the output",
      "code": "char x = 3, y = 4;\nif (x == y) cout << 'x' << 'y';",
      "answer": "nothing"
    },
    "O034": {
      "id": "O034",
      "type": "O",
      "chapter": 3,
      "page": 17,
      "source": "L11 p.15",
      "why": "The test succeeds. The first insertion prints 4, then y becomes 3 and the sum is 7.",
      "prompt": "Find the output",
      "code": "int x = 4, y = 4;\nif (x == y) cout << y--;\ncout << x + y;",
      "answer": "47"
    },
    "O035": {
      "id": "O035",
      "type": "O",
      "chapter": 3,
      "page": 17,
      "source": "Based on L11 p.20 · Final, 3.3",
      "why": "The assignment stores zero. Its value tests false, so the else branch prints that zero.",
      "prompt": "Find the output",
      "code": "int x = 5;\nif (x = 0)\n  cout << \"A\";\nelse\n  cout << x;",
      "answer": "0"
    },
    "O036": {
      "id": "O036",
      "type": "O",
      "chapter": 3,
      "page": 18,
      "source": "Based on Final · 2a",
      "why": "The outer test passes and the inner one fails. Its else prints B.",
      "prompt": "Find the output",
      "code": "int x = 3;\nif (x > 0)\n  if (x > 5)\n    cout << \"A\";\n  else\n    cout << \"B\";",
      "answer": "B"
    },
    "O037": {
      "id": "O037",
      "type": "O",
      "chapter": 3,
      "page": 18,
      "source": "Final · 2a",
      "why": "Since 7 differs from 8, the entire nested selection is skipped. The last two insertions still run.",
      "prompt": "Find the output",
      "code": "int x = 5, y = 7;\nif (y == 8)\n  if (x == 5)\n    cout << \"@@@@@\" << endl;\n  else\n    cout << \"#####\" << endl;\ncout << \"$$$$$\" << endl;\ncout << \"&&&&&\" << endl;",
      "answer": "$$$$$\n&&&&&"
    },
    "O038": {
      "id": "O038",
      "type": "O",
      "chapter": 3,
      "page": 18,
      "source": "Based on L11 p.28",
      "why": "Integer initialization discards both fractions. The test 3 <= 4 succeeds and the final insertion is unconditional.",
      "prompt": "Find the output",
      "code": "int x = 3.3, y = 4.4;\nif (x <= y) cout << x;\ncout << x;",
      "answer": "33"
    },
    "O039": {
      "id": "O039",
      "type": "O",
      "chapter": 3,
      "page": 18,
      "source": "2023 Q1 · 1.3",
      "why": "The assignment leaves y at 5 and raises x to 6. The comparison fails.",
      "prompt": "Find the output",
      "code": "int x = 5, y = 5;\ny = x++;\nif (x == y) cout << (x / y);",
      "answer": "nothing"
    },
    "O040": {
      "id": "O040",
      "type": "O",
      "chapter": 3,
      "page": 18,
      "source": "Based on Sheet 4 · 5",
      "why": "The test 1 > 2 is false. The conditional expression therefore supplies b.",
      "prompt": "Find the output",
      "code": "int a = 1, b = 2;\ncout << (a > b ? a : b);",
      "answer": "2"
    },
    "O041": {
      "id": "O041",
      "type": "O",
      "chapter": 3,
      "page": 19,
      "source": "Final · 2d",
      "why": "Negating 0 gives true. OR skips --count, so danger prints first and the count stays at 5.",
      "prompt": "Find the output",
      "code": "int found = 0, count = 5;\nif (!found || --count == 0) cout << \"danger\" << endl;\ncout << \"count = \" << count << endl;",
      "answer": "danger\ncount = 5"
    },
    "O042": {
      "id": "O042",
      "type": "O",
      "chapter": 3,
      "page": 19,
      "source": "Final · 2b",
      "why": "The if prints 12 and case 4 prints 17. Its break exits the switch before case 5. No space separates the values.",
      "prompt": "Find the output",
      "code": "int a = 4, b = 6, c = 3, d = 9;\nif (a == 4)\n  cout << (b % 2 == 0 ? \"12\" : \"14\");\nelse\n  cout << (d == 9 ? \"15\" : \"16\");\nswitch (a) {\ncase 4:\n  cout << (c == 3 ? \"17\" : \"18\");\n  break;\ncase 5:\n  cout << \"19\";\n  break;\ndefault:\n  cout << \"20\";\n}",
      "answer": "1217"
    },
    "O043": {
      "id": "O043",
      "type": "O",
      "chapter": 3,
      "page": 19,
      "source": "Based on Sheet 6 p.2",
      "why": "The false left operand skips ++x.",
      "prompt": "Find the output",
      "code": "int x = 3;\nif (0 && ++x) cout << \"A\";\ncout << x;",
      "answer": "3"
    },
    "O044": {
      "id": "O044",
      "type": "O",
      "chapter": 3,
      "page": 19,
      "source": "Based on Sheet 6 p.2",
      "why": "The true left operand skips ++x.",
      "prompt": "Find the output",
      "code": "int x = 3;\nif (1 || ++x) cout << \"A\";\ncout << x;",
      "answer": "A3"
    },
    "O045": {
      "id": "O045",
      "type": "O",
      "chapter": 3,
      "page": 19,
      "source": "Based on L4 pp.10-18",
      "why": "The comparison 2 > 4 is false, so negating it gives true. The second condition is true as well.",
      "prompt": "Find the output",
      "code": "int a = 2, b = 4;\ncout << (!(a > b) && b % 2 == 0);",
      "answer": "1"
    },
    "O046": {
      "id": "O046",
      "type": "O",
      "chapter": 3,
      "page": 20,
      "source": "Based on Sheet 3 · 9",
      "why": "The switch jumps to case 2 and continues into default because no break intervenes.",
      "prompt": "Find the output",
      "code": "int x = 2;\nswitch (x) {\ncase 1:\n  cout << 1;\ncase 2:\n  cout << 2;\ndefault:\n  cout << 3;\n}",
      "answer": "23"
    },
    "O047": {
      "id": "O047",
      "type": "O",
      "chapter": 3,
      "page": 20,
      "source": "Based on Sheet 3 · 13",
      "why": "No matching label or default exists.",
      "prompt": "Find the output",
      "code": "int x = 7;\nswitch (x) {\ncase 1:\n  cout << \"A\";\n  break;\ncase 2:\n  cout << \"B\";\n}",
      "answer": "nothing"
    },
    "O048": {
      "id": "O048",
      "type": "O",
      "chapter": 3,
      "page": 20,
      "source": "Based on L4 p.16",
      "why": "The first comparison already makes OR true.",
      "prompt": "Find the output",
      "code": "int x = 2;\ncout << (x > 1 || x < 0 && x == 0);",
      "answer": "1"
    },
    "O049": {
      "id": "O049",
      "type": "O",
      "chapter": 3,
      "page": 20,
      "source": "Based on L4 pp.10-12 and 20-22",
      "why": "The prefix updates give 1 and 1. Both are true, so the sum 2 is printed.",
      "prompt": "Find the output",
      "code": "int a = 0, b = 2;\nif (++a && --b) cout << a + b;",
      "answer": "2"
    },
    "O050": {
      "id": "O050",
      "type": "O",
      "chapter": 3,
      "page": 20,
      "source": "Based on L4 p.18 · Sheet 4, 5",
      "why": "Zero selects the third operand, 20. The negation of zero prints as 1.",
      "prompt": "Find the output",
      "code": "int n = 0;\ncout << (n ? 10 : 20) << \" \" << !n;",
      "answer": "20 1"
    },
    "O051": {
      "id": "O051",
      "type": "O",
      "chapter": 4,
      "page": 21,
      "source": "Sheet 4 · 25",
      "why": "The pass with i equal to 3 skips printing.",
      "prompt": "Find the output",
      "code": "for (int i = 0; i < 5; ++i) {\n  if (i == 3) continue;\n  cout << i << \" \";\n}",
      "answer": "0 1 2 4"
    },
    "O052": {
      "id": "O052",
      "type": "O",
      "chapter": 4,
      "page": 21,
      "source": "L11 p.21",
      "why": "The first value is 1. The strict upper bound excludes 10.",
      "prompt": "Find the output",
      "code": "for (int x = 1; x < 10; x++) cout << x << \" \";",
      "answer": "1 2 3 4 5 6 7 8 9"
    },
    "O053": {
      "id": "O053",
      "type": "O",
      "chapter": 4,
      "page": 21,
      "source": "L11 p.24",
      "why": "Start at 10. The last admitted value is 2 because 1 fails the strict test.",
      "prompt": "Find the output",
      "code": "for (int x = 10; x > 1; x--) cout << x << \" \";",
      "answer": "10 9 8 7 6 5 4 3 2"
    },
    "O054": {
      "id": "O054",
      "type": "O",
      "chapter": 4,
      "page": 21,
      "source": "Based on L5 p.13 · Sheet 4, 20",
      "why": "The semicolon is the empty body. The update reaches 4 before the first failed test.",
      "prompt": "Find the output",
      "code": "int i;\nfor (i = 0; i < 4; i++);\ncout << i;",
      "answer": "4"
    },
    "O055": {
      "id": "O055",
      "type": "O",
      "chapter": 4,
      "page": 21,
      "source": "L11 p.23",
      "why": "Only 4 passes the even test among the candidates 1, 4 and 7.",
      "prompt": "Find the output",
      "code": "for (int x = 1; x < 10; x += 3)\n  if (x % 2 == 0) cout << x << \" \";",
      "answer": "4"
    },
    "O056": {
      "id": "O056",
      "type": "O",
      "chapter": 4,
      "page": 22,
      "source": "Based on L7 p.38",
      "why": "The product starts at 1. The factors 2, 3 and 4 bring it to 24.",
      "prompt": "Find the output",
      "code": "int p = 1;\nfor (int i = 2; i <= 4; i++) p *= i;\ncout << p;",
      "answer": "24"
    },
    "O057": {
      "id": "O057",
      "type": "O",
      "chapter": 4,
      "page": 22,
      "source": "2023 Q1 · 1.4",
      "why": "The body and the update each add 1. The test sees 2, then 4, then 6.",
      "prompt": "Find the output",
      "code": "int x = 2;\nfor (; x < 5; x++) x = x + 1;\ncout << x;",
      "answer": "6"
    },
    "O058": {
      "id": "O058",
      "type": "O",
      "chapter": 4,
      "page": 22,
      "source": "Quiz 2 V2 · 2.11",
      "why": "The print is skipped only at 3. There are no spaces between the other digits.",
      "prompt": "Find the output",
      "code": "for (int n = 5; n > 0; n--) {\n  if (n == 3) continue;\n  cout << n;\n}",
      "answer": "5421"
    },
    "O059": {
      "id": "O059",
      "type": "O",
      "chapter": 4,
      "page": 22,
      "source": "L11 p.22",
      "why": "Each candidate is odd. The loop executes five times but the insertion never runs.",
      "prompt": "Find the output",
      "code": "for (int x = 1; x < 10; x += 2)\n  if (x % 2 == 0) cout << x << \" \";",
      "answer": "nothing"
    },
    "O060": {
      "id": "O060",
      "type": "O",
      "chapter": 4,
      "page": 22,
      "source": "2023 Q1 · 1.5",
      "why": "Only 4 and 7 leave a remainder of 1 on division by 3. No separator is printed.",
      "prompt": "Find the output",
      "code": "int x = 2;\nfor (; x < 10; x++)\n  if (x % 3 == 1) cout << x;",
      "answer": "47"
    },
    "O061": {
      "id": "O061",
      "type": "O",
      "chapter": 4,
      "page": 23,
      "source": "Sheet 5 · 2",
      "why": "The body prints each value before increasing it. The test fails at 5.",
      "prompt": "Find the output",
      "code": "int i = 0;\nwhile (i < 5) {\n  cout << i << \" \";\n  i++;\n}",
      "answer": "0 1 2 3 4"
    },
    "O062": {
      "id": "O062",
      "type": "O",
      "chapter": 4,
      "page": 23,
      "source": "Sheet 5 · 18",
      "why": "The test uses the previous count, but the body prints the reduced values 2, 1 and 0.",
      "prompt": "Find the output",
      "code": "int count = 3;\nwhile (count-- > 0) cout << count << \" \";",
      "answer": "2 1 0"
    },
    "O063": {
      "id": "O063",
      "type": "O",
      "chapter": 4,
      "page": 23,
      "source": "Quiz 1 V1 · 3a.3",
      "why": "The divisors are 4, 3, 2 and 1. The first remainder is 1 and the last is 0.",
      "prompt": "Find the output",
      "code": "int x = 4, y = 5;\ndo {\n  y %= x--;\n  cout << y << \" \";\n} while (x > 0);",
      "answer": "1 1 1 0"
    },
    "O064": {
      "id": "O064",
      "type": "O",
      "chapter": 4,
      "page": 23,
      "source": "Based on L5 p.11",
      "why": "The first pass precedes the test.",
      "prompt": "Find the output",
      "code": "int i = 5;\ndo {\n  cout << i;\n  i++;\n} while (i < 5);",
      "answer": "5"
    },
    "O065": {
      "id": "O065",
      "type": "O",
      "chapter": 4,
      "page": 23,
      "source": "Based on L4 p.20 · L5 p.11",
      "why": "The prefix update tests 1, 2 and 3 successfully. The test at 4 ends the loop.",
      "prompt": "Find the output",
      "code": "int i = 0;\nwhile (++i < 4) cout << i;",
      "answer": "123"
    },
    "O066": {
      "id": "O066",
      "type": "O",
      "chapter": 4,
      "page": 24,
      "source": "Based on Sheet 4 · 18",
      "why": "The body sees 1, 2 and 3. The last test compares 3 with 3 and still increments i to 4.",
      "prompt": "Find the output",
      "code": "int i = 0;\nwhile (i++ < 3) cout << i;\ncout << \":\" << i;",
      "answer": "123:4"
    },
    "O067": {
      "id": "O067",
      "type": "O",
      "chapter": 4,
      "page": 24,
      "source": "Based on L5 pp.8-9",
      "why": "Follow 3, 9, 27, 81, 243. The last value is the first to exceed 100.",
      "prompt": "Find the output",
      "code": "int product = 3;\nwhile (product <= 100) product *= 3;\ncout << product;",
      "answer": "243"
    },
    "O068": {
      "id": "O068",
      "type": "O",
      "chapter": 4,
      "page": 24,
      "source": "L5 p.32",
      "why": "Test the integers from 17 down to 2. Only multiples of 3 print, each on its own line.",
      "prompt": "Find the output",
      "code": "int x = 17;\nint i = x;\nwhile (i > 1) {\n  if (i % 3 == 0) cout << i << endl;\n  i--;\n}",
      "answer": "15\n12\n9\n6\n3"
    },
    "O069": {
      "id": "O069",
      "type": "O",
      "chapter": 4,
      "page": 24,
      "source": "Based on L5 p.11",
      "why": "The body prints 3 before the first test. The decrements to 2 and 1 repeat it, and zero stops it.",
      "prompt": "Find the output",
      "code": "int i = 3;\ndo { cout << i; } while (--i);",
      "answer": "321"
    },
    "O070": {
      "id": "O070",
      "type": "O",
      "chapter": 4,
      "page": 24,
      "source": "Based on L4 p.56 · L5 p.11",
      "why": "Increment first. The nonzero remainders at 1 and 3 trigger continue, so only 2 and 4 print.",
      "prompt": "Find the output",
      "code": "int i = 0;\nwhile (i < 4) {\n  i++;\n  if (i % 2) continue;\n  cout << i;\n}",
      "answer": "24"
    },
    "O071": {
      "id": "O071",
      "type": "O",
      "chapter": 4,
      "page": 25,
      "source": "Final · 2e",
      "why": "Skip the outer pass at 1. With i equal to 0 the sums are 0 and 1, and at 2 they are 2 and 3.",
      "prompt": "Find the output",
      "code": "for (int i = 0; i < 3; i++) {\n  if (i == 1) continue;\n  for (int j = 0; j < 2; j++) cout << i + j << \" \";\n}",
      "answer": "0 1 2 3"
    },
    "O072": {
      "id": "O072",
      "type": "O",
      "chapter": 4,
      "page": 25,
      "source": "Sheet 6 p.1",
      "why": "The inner loop prints at j equal to 1 and breaks at 2. It restarts for each outer value.",
      "prompt": "Find the output",
      "code": "for (int i = 1; i <= 2; i++) {\n  for (int j = 1; j <= 3; j++) {\n    if (j == 2) break;\n    cout << i << j << \" \";\n  }\n}",
      "answer": "11 21"
    },
    "O073": {
      "id": "O073",
      "type": "O",
      "chapter": 4,
      "page": 25,
      "source": "Based on Sheet 6 p.1 · Quiz 1 V1, 3a.1",
      "why": "Row i contains i stars.",
      "prompt": "Find the output",
      "code": "for (int i = 1; i <= 3; i++) {\n  for (int j = 0; j < i; j++) cout << \"*\";\n  cout << endl;\n}",
      "answer": "*\n**\n***"
    },
    "O074": {
      "id": "O074",
      "type": "O",
      "chapter": 4,
      "page": 25,
      "source": "Based on Sheet 6 p.1",
      "why": "Four complete groups of five increments.",
      "prompt": "Find the output",
      "code": "int s = 0;\nfor (int i = 0; i < 4; i++)\n  for (int j = 0; j < 5; j++) s++;\ncout << s;",
      "answer": "20"
    },
    "O075": {
      "id": "O075",
      "type": "O",
      "chapter": 4,
      "page": 25,
      "source": "Based on Sheet 6 p.1",
      "why": "For i equal to 2 the products are 2 and 4. For i equal to 1 they are 1 and 2.",
      "prompt": "Find the output",
      "code": "for (int i = 2; i > 0; i--)\n  for (int j = 1; j <= 2; j++) cout << i * j << \" \";",
      "answer": "2 4 1 2"
    },
    "O076": {
      "id": "O076",
      "type": "O",
      "chapter": 4,
      "page": 26,
      "source": "Based on Sheet 6 p.1",
      "why": "Each row starts at i and ends at 3. Increasing the starting value shortens each row by one digit.",
      "prompt": "Find the output",
      "code": "for (int i = 1; i < 4; i++) {\n  for (int j = i; j < 4; j++) cout << j;\n  cout << endl;\n}",
      "answer": "123\n23\n3"
    },
    "O077": {
      "id": "O077",
      "type": "O",
      "chapter": 4,
      "page": 26,
      "source": "Based on Sheet 6 p.1",
      "why": "Add row lengths 1, 2 and 3.",
      "prompt": "Find the output",
      "code": "int c = 0;\nfor (int i = 1; i <= 3; i++)\n  for (int j = 1; j <= i; j++) c++;\ncout << c;",
      "answer": "6"
    },
    "O078": {
      "id": "O078",
      "type": "O",
      "chapter": 4,
      "page": 26,
      "source": "Based on Sheet 6 pp.1-3",
      "why": "Skip the equal pairs 00 and 11. The other pairs print with a space after each one.",
      "prompt": "Find the output",
      "code": "for (int i = 0; i < 2; i++)\n  for (int j = 0; j < 3; j++) {\n    if (i == j) continue;\n    cout << i << j << \" \";\n  }",
      "answer": "01 02 10 12"
    },
    "O079": {
      "id": "O079",
      "type": "O",
      "chapter": 4,
      "page": 26,
      "source": "Based on L5 p.35",
      "why": "The first inner loop advances j from 0 to 2. It is never reset, so the other two passes print nothing.",
      "prompt": "Find the output",
      "code": "int j = 0;\nfor (int i = 1; i <= 3; i++)\n  while (j < 2) cout << j++;",
      "answer": "01"
    },
    "O080": {
      "id": "O080",
      "type": "O",
      "chapter": 4,
      "page": 26,
      "source": "Based on Sheet 6 p.1",
      "why": "Each inner loop prints the current i once and exits. The outer loop adds a hyphen on every pass.",
      "prompt": "Find the output",
      "code": "for (int i = 0; i < 3; i++) {\n  for (int j = 0; j < 2; j++) {\n    cout << i;\n    break;\n  }\n  cout << \"-\";\n}",
      "answer": "0-1-2-"
    },
    "O081": {
      "id": "O081",
      "type": "O",
      "chapter": 5,
      "page": 27,
      "source": "Based on Final · 5",
      "why": "The function multiplies 3 by 3 by 3 and returns 27.",
      "prompt": "Find the output",
      "code": "float cube(float n) { return n * n * n; }\n\nint main() {\n  cout << cube(3);\n}",
      "answer": "27"
    },
    "O082": {
      "id": "O082",
      "type": "O",
      "chapter": 5,
      "page": 27,
      "source": "Based on Lab 6 · Ex. 5",
      "why": "The loop includes 5, so the total is 1 + 2 + 3 + 4 + 5.",
      "prompt": "Find the output",
      "code": "int sum(int n) {\n  int total = 0;\n  for (int i = 1; i <= n; ++i) total += i;\n  return total;\n}\n\nint main() {\n  cout << sum(5);\n}",
      "answer": "15"
    },
    "O083": {
      "id": "O083",
      "type": "O",
      "chapter": 5,
      "page": 27,
      "source": "Based on Lab 6 · Ex. 3",
      "why": "The inner call returns 4. Comparing 7 with that result returns 4 again.",
      "prompt": "Find the output",
      "code": "int small(int a, int b) { return a < b ? a : b; }\n\nint main() {\n  cout << small(7, small(4, 9));\n}",
      "answer": "4"
    },
    "O084": {
      "id": "O084",
      "type": "O",
      "chapter": 6,
      "page": 27,
      "source": "Based on Lab 7A p.7",
      "why": "The function prints its local value 5. The original x in main still prints as 3.",
      "prompt": "Find the output",
      "code": "void change(int x) {\n  x += 2;\n  cout << x;\n}\n\nint main() {\n  int x = 3;\n  change(x);\n  cout << x;\n}",
      "answer": "53"
    },
    "O085": {
      "id": "O085",
      "type": "O",
      "chapter": 5,
      "page": 27,
      "source": "L6 p.11",
      "why": "The product is 12. Adding 13 gives 25, whose square root is 5.",
      "prompt": "Find the output",
      "code": "double c = 13.0, d = 3.0, f = 4.0;\ncout << sqrt(c + d * f);",
      "answer": "5"
    },
    "O086": {
      "id": "O086",
      "type": "O",
      "chapter": 5,
      "page": 28,
      "source": "Lab 6 · Ex. 4",
      "why": "For 5.1, floor gives 5, ceiling gives 6 and rounding to the nearest integer gives 5.",
      "prompt": "Find the output",
      "code": "cout << floor(5.1) << \" \" << ceil(5.1) << \" \"\n     << round(5.1);",
      "answer": "5 6 5"
    },
    "O087": {
      "id": "O087",
      "type": "O",
      "chapter": 5,
      "page": 28,
      "source": "Based on Lab 6 · Ex. 4",
      "why": "Three factors of 3 give 27. The positive square root of 64 is 8.",
      "prompt": "Find the output",
      "code": "cout << pow(3, 3) << \" \" << sqrt(64);",
      "answer": "27 8"
    },
    "O088": {
      "id": "O088",
      "type": "O",
      "chapter": 5,
      "page": 28,
      "source": "Based on L6 p.4 · L2 p.34 · L4 p.2",
      "why": "The odd argument 5 returns 6 immediately. For 6, the second return gives 3.",
      "prompt": "Find the output",
      "code": "int f(int x) {\n  if (x % 2) return x + 1;\n  return x / 2;\n}\n\nint main() {\n  cout << f(5) << \" \" << f(6);\n}",
      "answer": "6 3"
    },
    "O089": {
      "id": "O089",
      "type": "O",
      "chapter": 5,
      "page": 28,
      "source": "Based on L6 p.4 · L2 p.34",
      "why": "Integer division happens inside each call. The results are 3 and 1, which add to 4.",
      "prompt": "Find the output",
      "code": "int f(int x) { return x / 2; }\n\nint main() {\n  cout << f(7) + f(3);\n}",
      "answer": "4"
    },
    "O090": {
      "id": "O090",
      "type": "O",
      "chapter": 6,
      "page": 28,
      "source": "Based on L7 p.30",
      "why": "The local name selects 4. The leading scope operator in ::x selects the global value 9.",
      "prompt": "Find the output",
      "code": "int x = 9;\n\nint main() {\n  int x = 4;\n  cout << x << \" \" << ::x;\n}",
      "answer": "4 9"
    },
    "O091": {
      "id": "O091",
      "type": "O",
      "chapter": 6,
      "page": 29,
      "source": "Based on L7 p.17",
      "why": "The reference parameter names a itself. Adding 2 changes the original 5 to 7.",
      "prompt": "Find the output",
      "code": "void add(int &x) { x += 2; }\n\nint main() {\n  int a = 5;\n  add(a);\n  cout << a;\n}",
      "answer": "7"
    },
    "O092": {
      "id": "O092",
      "type": "O",
      "chapter": 6,
      "page": 29,
      "source": "Based on L7 pp.16-19",
      "why": "The local copy of x becomes 3 and is added to y by reference. The caller sees x = 2 and y = 6.",
      "prompt": "Find the output",
      "code": "void f(int a, int &b) {\n  a++;\n  b += a;\n}\n\nint main() {\n  int x = 2, y = 3;\n  f(x, y);\n  cout << x << \" \" << y;\n}",
      "answer": "2 6"
    },
    "O093": {
      "id": "O093",
      "type": "O",
      "chapter": 5,
      "page": 29,
      "source": "Based on Lab 7B · Ex. 6",
      "why": "The three products use 4 × 2, 3 × 2 and 3 × 5. Supplied dimensions replace defaults in order.",
      "prompt": "Find the output",
      "code": "int area(int length = 4, int width = 2) {\n  return length * width;\n}\n\nint main() {\n  cout << area() << \" \" << area(3) << \" \" << area(3, 5);\n}",
      "answer": "8 6 15"
    },
    "O094": {
      "id": "O094",
      "type": "O",
      "chapter": 5,
      "page": 30,
      "source": "Based on L7 p.31",
      "why": "The one-argument function adds 1. The two-argument function multiplies 3 by 4.",
      "prompt": "Find the output",
      "code": "int f(int x) { return x + 1; }\nint f(int x, int y) { return x * y; }\n\nint main() {\n  cout << f(3) << \" \" << f(3, 4);\n}",
      "answer": "4 12"
    },
    "O095": {
      "id": "O095",
      "type": "O",
      "chapter": 5,
      "page": 30,
      "source": "Sheet 8 · 7",
      "why": "Add 4, 3, 2 and 1.",
      "prompt": "Find the output",
      "code": "int func(int n) {\n  if (n == 0) return 0;\n  return n + func(n - 1);\n}\n\nint main() {\n  cout << func(4);\n}",
      "answer": "10"
    },
    "O096": {
      "id": "O096",
      "type": "O",
      "chapter": 5,
      "page": 30,
      "source": "Sheet 8 · 11",
      "why": "The arguments are 3, 1 and -1. The last call returns zero, so the sum is 3 + 1.",
      "prompt": "Find the output",
      "code": "int add(int n) {\n  if (n <= 0) return 0;\n  return n + add(n - 2);\n}\n\nint main() {\n  cout << add(3);\n}",
      "answer": "4"
    },
    "O097": {
      "id": "O097",
      "type": "O",
      "chapter": 5,
      "page": 31,
      "source": "Based on L7 p.37",
      "why": "Multiply 4 by 3 by 2 by 1.",
      "prompt": "Find the output",
      "code": "int fact(int n) {\n  if (n == 0) return 1;\n  return n * fact(n - 1);\n}\n\nint main() {\n  cout << fact(4);\n}",
      "answer": "24"
    },
    "O098": {
      "id": "O098",
      "type": "O",
      "chapter": 6,
      "page": 31,
      "source": "Based on L7 p.23",
      "why": "The reference b names a. Increasing b changes the same integer to 5. Both insertions print it.",
      "prompt": "Find the output",
      "code": "int a = 4;\nint &b = a;\nb++;\ncout << a << b;",
      "answer": "55"
    },
    "O099": {
      "id": "O099",
      "type": "O",
      "chapter": 6,
      "page": 31,
      "source": "Based on Lab 7A · Ex. 5",
      "why": "The temporary preserves 3 while the first reference receives 8. The second then receives 3.",
      "prompt": "Find the output",
      "code": "void swap(int &a, int &b) {\n  int t = a;\n  a = b;\n  b = t;\n}\n\nint main() {\n  int x = 3, y = 8;\n  swap(x, y);\n  cout << x << y;\n}",
      "answer": "83"
    },
    "O100": {
      "id": "O100",
      "type": "O",
      "chapter": 5,
      "page": 31,
      "source": "Quiz 2 V1 · 2.11",
      "why": "The supplied argument sets x to 5. The second argument defaults to zero.",
      "prompt": "Find the output",
      "code": "int fun(int x = 0, int y = 0);\nint fun(int x, int y) { return x + y; }\n\nint main() {\n  cout << fun(5);\n}",
      "answer": "5"
    },
    "O101": {
      "id": "O101",
      "type": "O",
      "chapter": 7,
      "page": 32,
      "source": "Based on L7 p.13",
      "why": "Writing 8 through p updates x. Printing x therefore gives 8.",
      "prompt": "Find the output",
      "code": "int x = 5;\nint *p = &x;\n*p = 8;\ncout << x;",
      "answer": "8"
    },
    "O102": {
      "id": "O102",
      "type": "O",
      "chapter": 7,
      "page": 32,
      "source": "Based on L7 pp.9-13",
      "why": "The pointer is redirected to y before the increment. The unchanged 2 and the new 8 print together.",
      "prompt": "Find the output",
      "code": "int x = 2, y = 7;\nint *p = &x;\np = &y;\n(*p)++;\ncout << x << y;",
      "answer": "28"
    },
    "O103": {
      "id": "O103",
      "type": "O",
      "chapter": 7,
      "page": 32,
      "source": "Based on Summary 9 pp.1-2",
      "why": "Both pointers refer to a. Adding 3 through q changes the value read through p from 4 to 7.",
      "prompt": "Find the output",
      "code": "int a = 4;\nint *p = &a, *q = p;\n*q += 3;\ncout << *p;",
      "answer": "7"
    },
    "O104": {
      "id": "O104",
      "type": "O",
      "chapter": 7,
      "page": 32,
      "source": "Based on L7 p.13 · L4 p.21",
      "why": "Dereferencing selects n. Postfix prints the old value 6 before the next statement reads 7.",
      "prompt": "Find the output",
      "code": "int n = 6;\nint *p = &n;\ncout << (*p)++ << \" \";\ncout << n;",
      "answer": "6 7"
    },
    "O105": {
      "id": "O105",
      "type": "O",
      "chapter": 7,
      "page": 32,
      "source": "Based on Summary 9 p.5",
      "why": "The function doubles the caller's integer.",
      "prompt": "Find the output",
      "code": "void f(int *p) { *p *= 2; }\n\nint main() {\n  int a = 6;\n  f(&a);\n  cout << a;\n}",
      "answer": "12"
    },
    "O106": {
      "id": "O106",
      "type": "O",
      "chapter": 8,
      "page": 33,
      "source": "Final · 2c",
      "why": "Prefix raises the second element to 3. Postfix gives the original third element, 3. The last two sum to 9.",
      "prompt": "Find the output",
      "code": "int arr[5] = {1, 2, 3, 4, 5};\nint x, y, z;\nx = ++arr[1];\ny = arr[2]++;\nz = arr[3] + arr[4];\ncout << x << \" \" << y << \" \" << z;",
      "answer": "3 3 9"
    },
    "O107": {
      "id": "O107",
      "type": "O",
      "chapter": 8,
      "page": 33,
      "source": "Based on L9 p.6 · L5 p.27",
      "why": "Traverse from the last element to the first.",
      "prompt": "Find the output",
      "code": "int a[4] = {2, 4, 6, 8};\nfor (int i = 3; i >= 0; i--) cout << a[i];",
      "answer": "8642"
    },
    "O108": {
      "id": "O108",
      "type": "O",
      "chapter": 8,
      "page": 33,
      "source": "Quiz 2 V1 · 2.1",
      "why": "Element 0 holds 1, so index 3 refers to the fourth element.",
      "prompt": "Find the output",
      "code": "int arr[] = {1, 2, 3, 4, 5};\ncout << arr[3] << endl;",
      "answer": "4"
    },
    "O109": {
      "id": "O109",
      "type": "O",
      "chapter": 8,
      "page": 33,
      "source": "Based on L9 p.6",
      "why": "The inner subscript gives 2, which selects the third element, 1.",
      "prompt": "Find the output",
      "code": "int a[3] = {2, 0, 1};\ncout << a[a[0]];",
      "answer": "1"
    },
    "O110": {
      "id": "O110",
      "type": "O",
      "chapter": 7,
      "page": 33,
      "source": "Based on Summary 9 p.5",
      "why": "Offsets 0 and 2 select the first and last elements.",
      "prompt": "Find the output",
      "code": "int a[3] = {3, 6, 9};\nint *p = a;\ncout << *p << \" \" << *(p + 2);",
      "answer": "3 9"
    },
    "O111": {
      "id": "O111",
      "type": "O",
      "chapter": 8,
      "page": 34,
      "source": "Based on Final · 6",
      "why": "Only 1 and 4 are positive. The negative value and zero add nothing to the counter.",
      "prompt": "Find the output",
      "code": "int a[4] = {1, -2, 0, 4}, c = 0;\nfor (int i = 0; i < 4; i++)\n  if (a[i] > 0) c++;\ncout << c;",
      "answer": "2"
    },
    "O112": {
      "id": "O112",
      "type": "O",
      "chapter": 8,
      "page": 34,
      "source": "Based on L9 p.6 · Lab 6, Ex. 5",
      "why": "The second element becomes 3. The final update adds that new 3 to the last element.",
      "prompt": "Find the output",
      "code": "int a[3] = {1, 2, 3};\nfor (int i = 1; i < 3; i++) a[i] += a[i - 1];\ncout << a[2];",
      "answer": "6"
    },
    "O113": {
      "id": "O113",
      "type": "O",
      "chapter": 8,
      "page": 34,
      "source": "Based on Lab 8 · Ex. 6",
      "why": "The search stops at the first match.",
      "prompt": "Find the output",
      "code": "int a[4] = {2, 4, 2, 6};\nfor (int i = 0; i < 4; i++)\n  if (a[i] == 2) {\n    cout << i;\n    break;\n  }",
      "answer": "0"
    },
    "O114": {
      "id": "O114",
      "type": "O",
      "chapter": 8,
      "page": 34,
      "source": "Based on Lab 8 · Ex. 5",
      "why": "The elements total 15. Dividing by the three elements gives 5.",
      "prompt": "Find the output",
      "code": "int a[3] = {2, 5, 8};\nint s = 0;\nfor (int i = 0; i < 3; i++) s += a[i];\ncout << s / 3;",
      "answer": "5"
    },
    "O115": {
      "id": "O115",
      "type": "O",
      "chapter": 8,
      "page": 35,
      "source": "Based on Lab 8 · Ex. 6",
      "why": "The function reads the first element, 3, and writes twice that value into the original second element.",
      "prompt": "Find the output",
      "code": "void f(int a[]) { a[1] = a[0] * 2; }\n\nint main() {\n  int a[2] = {3, 4};\n  f(a);\n  cout << a[1];\n}",
      "answer": "6"
    },
    "O116": {
      "id": "O116",
      "type": "O",
      "chapter": 9,
      "page": 35,
      "source": "Based on L10 p.6 · Summary 10 p.7",
      "why": "The two members are initialized to 3 and 4. The dot operator selects them for addition.",
      "prompt": "Find the output",
      "code": "struct Point {\n  int x, y;\n};\n\nint main() {\n  Point p = {3, 4};\n  cout << p.x + p.y;\n}",
      "answer": "7"
    },
    "O117": {
      "id": "O117",
      "type": "O",
      "chapter": 9,
      "page": 35,
      "source": "Based on Final · 3.4 and L10 p.6",
      "why": "The code member contains A. The number follows immediately, with no inserted space.",
      "prompt": "Find the output",
      "code": "struct Part {\n  int number;\n  char code;\n};\n\nint main() {\n  Part p = {7, 'A'};\n  cout << p.code << p.number;\n}",
      "answer": "A7"
    },
    "O118": {
      "id": "O118",
      "type": "O",
      "chapter": 9,
      "page": 36,
      "source": "Based on Sheet 10 · 20",
      "why": "After copying the two integers, incrementing the width of b leaves the width of a at 3.",
      "prompt": "Find the output",
      "code": "struct Box {\n  int w, h;\n};\n\nint main() {\n  Box a = {3, 5}, b = a;\n  b.w++;\n  cout << a.w << \" \" << b.w;\n}",
      "answer": "3 4"
    },
    "O119": {
      "id": "O119",
      "type": "O",
      "chapter": 9,
      "page": 36,
      "source": "Based on L10 p.6 · Summary 10 p.7",
      "why": "The price is 5 and the quantity is 3, so the product is 15.",
      "prompt": "Find the output",
      "code": "struct Item {\n  int price, count;\n};\n\nint main() {\n  Item a = {5, 3};\n  cout << a.price * a.count;\n}",
      "answer": "15"
    },
    "O120": {
      "id": "O120",
      "type": "O",
      "chapter": 9,
      "page": 36,
      "source": "Based on L10 p.6",
      "why": "Subtracting 4 leaves both members equal to 4. Equality therefore prints as 1.",
      "prompt": "Find the output",
      "code": "struct Pair {\n  int x, y;\n};\n\nint main() {\n  Pair p = {4, 8};\n  p.y -= p.x;\n  cout << (p.x == p.y);\n}",
      "answer": "1"
    },
    "T001": {
      "id": "T001",
      "type": "T",
      "chapter": 1,
      "page": 37,
      "source": "L1 p.8",
      "why": "The processor executes machine instructions. C++ source must first be translated.",
      "prompt": "The processor can execute C++ source code directly.",
      "options": [
        "True",
        "False"
      ],
      "answer": "False"
    },
    "T002": {
      "id": "T002",
      "type": "T",
      "chapter": 1,
      "page": 37,
      "source": "Quiz 1 V2 · 1.9",
      "why": "Names such as ADD are easier to read than binary instructions.",
      "prompt": "Assembly language uses English-like abbreviations for machine instructions.",
      "options": [
        "True",
        "False"
      ],
      "answer": "True"
    },
    "T003": {
      "id": "T003",
      "type": "T",
      "chapter": 1,
      "page": 37,
      "source": "Exam 1 · 2",
      "why": "An assembler performs this translation.",
      "prompt": "An interpreter is the translator designed to convert assembly language into machine code.",
      "options": [
        "True",
        "False"
      ],
      "answer": "False"
    },
    "T004": {
      "id": "T004",
      "type": "T",
      "chapter": 1,
      "page": 37,
      "source": "Exam 1 · 3",
      "why": "A portable program can move between platforms with few changes.",
      "prompt": "Portability describes how readily software can run on different computer platforms.",
      "options": [
        "True",
        "False"
      ],
      "answer": "True"
    },
    "T005": {
      "id": "T005",
      "type": "T",
      "chapter": 1,
      "page": 37,
      "source": "L1 p.14",
      "why": "A new program can call an existing function again.",
      "prompt": "Reusability means a programmer must rewrite a library function for each project.",
      "options": [
        "True",
        "False"
      ],
      "answer": "False"
    },
    "T006": {
      "id": "T006",
      "type": "T",
      "chapter": 1,
      "page": 37,
      "source": "Exam 1 · 7",
      "why": "The ALU performs those operations. The control unit coordinates the units.",
      "prompt": "The control unit performs the arithmetic and logical comparisons inside the CPU.",
      "options": [
        "True",
        "False"
      ],
      "answer": "False"
    },
    "T007": {
      "id": "T007",
      "type": "T",
      "chapter": 1,
      "page": 37,
      "source": "Exam 1 · 4",
      "why": "The steps specify how to reach a solution before implementation.",
      "prompt": "An algorithm describes a step-by-step way to solve a problem.",
      "options": [
        "True",
        "False"
      ],
      "answer": "True"
    },
    "T008": {
      "id": "T008",
      "type": "T",
      "chapter": 1,
      "page": 37,
      "source": "Exam 1 · 5",
      "why": "The programmer converts the designed steps into code, then checks the result.",
      "prompt": "In the development cycle covered in class, implementation follows algorithm design.",
      "options": [
        "True",
        "False"
      ],
      "answer": "True"
    },
    "T009": {
      "id": "T009",
      "type": "T",
      "chapter": 1,
      "page": 37,
      "source": "Sheet 1 · 10",
      "why": "The smallest unit is the bit. A field can contain several characters.",
      "prompt": "A field is the smallest unit of data in the data hierarchy.",
      "options": [
        "True",
        "False"
      ],
      "answer": "False"
    },
    "T010": {
      "id": "T010",
      "type": "T",
      "chapter": 1,
      "page": 37,
      "source": "Exam 1 · 9",
      "why": "A record stores related fields, such as the details of one person.",
      "prompt": "Related fields can be grouped to form a record.",
      "options": [
        "True",
        "False"
      ],
      "answer": "True"
    },
    "T011": {
      "id": "T011",
      "type": "T",
      "chapter": 1,
      "page": 38,
      "source": "2023 Q1 · 2.6",
      "why": "Where a function appears in the file does not decide when it runs.",
      "prompt": "Execution starts in `main` even when another function is defined first.",
      "options": [
        "True",
        "False"
      ],
      "answer": "True"
    },
    "T012": {
      "id": "T012",
      "type": "T",
      "chapter": 1,
      "page": 38,
      "source": "L2 pp.5-8",
      "why": "The directive ends at the line break. It is not a C++ statement.",
      "prompt": "The directive `#include <iostream>` must end with a semicolon.",
      "options": [
        "True",
        "False"
      ],
      "answer": "False"
    },
    "T013": {
      "id": "T013",
      "type": "T",
      "chapter": 1,
      "page": 38,
      "source": "Quiz 1 V1 · 1.9",
      "why": "The compiler permits whitespace between statements.",
      "prompt": "Extra blank lines between statements cause a syntax error.",
      "options": [
        "True",
        "False"
      ],
      "answer": "False"
    },
    "T014": {
      "id": "T014",
      "type": "T",
      "chapter": 1,
      "page": 38,
      "source": "L2 p.4",
      "why": "The closing delimiter ends this kind of comment.",
      "prompt": "A comment enclosed in `/*` and `*/` can extend over more than one line.",
      "options": [
        "True",
        "False"
      ],
      "answer": "True"
    },
    "T015": {
      "id": "T015",
      "type": "T",
      "chapter": 1,
      "page": 38,
      "source": "Quiz 1 V2 · 1.10",
      "why": "The compiler ignores the comment text.",
      "prompt": "The program prints any text written after `//` in a line comment.",
      "options": [
        "True",
        "False"
      ],
      "answer": "False"
    },
    "T016": {
      "id": "T016",
      "type": "T",
      "chapter": 1,
      "page": 38,
      "source": "Exam 1 · 13",
      "why": "The return value reports the program’s status to the operating system.",
      "prompt": "Returning 0 from `main` indicates successful completion.",
      "options": [
        "True",
        "False"
      ],
      "answer": "True"
    },
    "T017": {
      "id": "T017",
      "type": "T",
      "chapter": 1,
      "page": 38,
      "source": "Quiz 1 V1 · 1.5",
      "why": "They start with letters and use only letters, digits and underscores.",
      "prompt": "The names `m928134`, `a`, `j7` and `her_sales` are valid local variable names.",
      "options": [
        "True",
        "False"
      ],
      "answer": "True"
    },
    "T018": {
      "id": "T018",
      "type": "T",
      "chapter": 1,
      "page": 38,
      "source": "Quiz 1 V2 · 1.8",
      "why": "The name h22 is valid because its first character is a letter.",
      "prompt": "All five names `3g`, `87`, `67h2`, `h22` and `2h` are invalid variable names.",
      "options": [
        "True",
        "False"
      ],
      "answer": "False"
    },
    "T019": {
      "id": "T019",
      "type": "T",
      "chapter": 1,
      "page": 38,
      "source": "Exam 1 · 8",
      "why": "C++ distinguishes uppercase and lowercase letters.",
      "prompt": "Changing `total` to `Total` always refers to the same variable.",
      "options": [
        "True",
        "False"
      ],
      "answer": "False"
    },
    "T020": {
      "id": "T020",
      "type": "T",
      "chapter": 1,
      "page": 38,
      "source": "2023 Q1 · 2.3",
      "why": "The declaration introduces the name and its type.",
      "prompt": "A local variable must be declared before a statement can use its name.",
      "options": [
        "True",
        "False"
      ],
      "answer": "True"
    },
    "T021": {
      "id": "T021",
      "type": "T",
      "chapter": 1,
      "page": 39,
      "source": "Quiz 1 V1 · 1.7",
      "why": "One insertion can contain multiple newline characters.",
      "prompt": "Printing three lines of output requires three separate `cout` statements.",
      "options": [
        "True",
        "False"
      ],
      "answer": "False"
    },
    "T022": {
      "id": "T022",
      "type": "T",
      "chapter": 1,
      "page": 39,
      "source": "Quiz 1 V1 · 1.8",
      "why": "Stream extraction stores the input in its destination.",
      "prompt": "For an integer variable x, `cin >> x;` can read a value into x.",
      "options": [
        "True",
        "False"
      ],
      "answer": "True"
    },
    "T023": {
      "id": "T023",
      "type": "T",
      "chapter": 1,
      "page": 39,
      "source": "L2 p.29",
      "why": "It prints 23. A separator has to be inserted explicitly.",
      "prompt": "The statement `cout << 2 << 3;` prints a space between 2 and 3.",
      "options": [
        "True",
        "False"
      ],
      "answer": "False"
    },
    "T024": {
      "id": "T024",
      "type": "T",
      "chapter": 1,
      "page": 39,
      "source": "Quiz 2 V2 · 2.1",
      "why": "Both actions occur when endl is inserted into the stream.",
      "prompt": "The manipulator `endl` inserts a newline and flushes the output stream.",
      "options": [
        "True",
        "False"
      ],
      "answer": "True"
    },
    "T025": {
      "id": "T025",
      "type": "T",
      "chapter": 1,
      "page": 39,
      "source": "Quiz 1 V1 · 1.10",
      "why": "A carriage return moves to the start of the current line on a conventional terminal.",
      "prompt": "The escape sequence `\\r` represents a carriage return.",
      "options": [
        "True",
        "False"
      ],
      "answer": "True"
    },
    "T026": {
      "id": "T026",
      "type": "T",
      "chapter": 1,
      "page": 39,
      "source": "Quiz 2 V1 · 2.10",
      "why": "A horizontal tab advances to a tab stop. Use a newline to change lines.",
      "prompt": "The escape sequence `\\t` starts a new line.",
      "options": [
        "True",
        "False"
      ],
      "answer": "False"
    },
    "T027": {
      "id": "T027",
      "type": "T",
      "chapter": 1,
      "page": 39,
      "source": "L2 p.8",
      "why": "The space between A and B is part of the text.",
      "prompt": "The compiler discards spaces inside a string literal such as `\"A B\"`.",
      "options": [
        "True",
        "False"
      ],
      "answer": "False"
    },
    "T028": {
      "id": "T028",
      "type": "T",
      "chapter": 1,
      "page": 39,
      "source": "Exam 1 · 16",
      "why": "Floating-point types can represent fractional values.",
      "prompt": "A variable of type `double` can hold the value 2.5.",
      "options": [
        "True",
        "False"
      ],
      "answer": "True"
    },
    "T029": {
      "id": "T029",
      "type": "T",
      "chapter": 1,
      "page": 39,
      "source": "2023 Q2 · 1.1",
      "why": "A Boolean stores one of those two states.",
      "prompt": "The two values of type `bool` are `true` and `false`.",
      "options": [
        "True",
        "False"
      ],
      "answer": "True"
    },
    "T030": {
      "id": "T030",
      "type": "T",
      "chapter": 1,
      "page": 39,
      "source": "Final · 1.9",
      "why": "An increment writes a new value, which a constant does not allow.",
      "prompt": "A constant declared with `const int n = 5;` can later be changed by `n++;`.",
      "options": [
        "True",
        "False"
      ],
      "answer": "False"
    },
    "T031": {
      "id": "T031",
      "type": "T",
      "chapter": 2,
      "page": 40,
      "source": "Quiz 1 V2 · 1.3",
      "why": "The fractional part is discarded before the result is used.",
      "prompt": "Dividing two positive integers with `/` produces an integer quotient.",
      "options": [
        "True",
        "False"
      ],
      "answer": "True"
    },
    "T032": {
      "id": "T032",
      "type": "T",
      "chapter": 2,
      "page": 40,
      "source": "Exam 1 · 17",
      "why": "Both operands are integers. The quotient 3 is converted to double.",
      "prompt": "After `double x = 17 / 5;`, x contains 3.4.",
      "options": [
        "True",
        "False"
      ],
      "answer": "False"
    },
    "T033": {
      "id": "T033",
      "type": "T",
      "chapter": 2,
      "page": 40,
      "source": "2023 Q1 · 2.8",
      "why": "For example, 10 divided by 3 leaves 1.",
      "prompt": "For positive integers, `%` gives the remainder after integer division.",
      "options": [
        "True",
        "False"
      ],
      "answer": "True"
    },
    "T034": {
      "id": "T034",
      "type": "T",
      "chapter": 2,
      "page": 40,
      "source": "Quiz 1 V1 · 3b",
      "why": "The divisor is zero. There is no defined integer remainder.",
      "prompt": "The expression `2 % (2 - 2)` has a guaranteed value of zero.",
      "options": [
        "True",
        "False"
      ],
      "answer": "False"
    },
    "T035": {
      "id": "T035",
      "type": "T",
      "chapter": 2,
      "page": 40,
      "source": "Quiz 2 V1 · 1.13",
      "why": "Multiplication takes precedence over addition even without parentheses.",
      "prompt": "Without parentheses, every arithmetic expression groups strictly from left to right.",
      "options": [
        "True",
        "False"
      ],
      "answer": "False"
    },
    "T036": {
      "id": "T036",
      "type": "T",
      "chapter": 2,
      "page": 40,
      "source": "L2 p.38",
      "why": "Division and multiplication share precedence and group from the left.",
      "prompt": "The expression `12 / 3 * 2` groups as `(12 / 3) * 2`.",
      "options": [
        "True",
        "False"
      ],
      "answer": "True"
    },
    "T037": {
      "id": "T037",
      "type": "T",
      "chapter": 2,
      "page": 40,
      "source": "Final · 4a.2",
      "why": "The integer quotient is 6. Its remainder on division by 2 is 0.",
      "prompt": "With integer x equal to 30, `(x + 3) / 5 % 2` evaluates to 1.",
      "options": [
        "True",
        "False"
      ],
      "answer": "False"
    },
    "T038": {
      "id": "T038",
      "type": "T",
      "chapter": 2,
      "page": 40,
      "source": "Final · 4a.3",
      "why": "The product 27 divided by 3 gives 9.",
      "prompt": "In `3 * 9 * (3 + (9 * 3 / 3))`, the innermost parentheses give 9.",
      "options": [
        "True",
        "False"
      ],
      "answer": "True"
    },
    "T039": {
      "id": "T039",
      "type": "T",
      "chapter": 2,
      "page": 40,
      "source": "Quiz 1 V1 · 2a.1",
      "why": "The previous value of power is multiplied by x and replaced by the result.",
      "prompt": "For integer variables, `power *= x;` stores the product back in power.",
      "options": [
        "True",
        "False"
      ],
      "answer": "True"
    },
    "T040": {
      "id": "T040",
      "type": "T",
      "chapter": 2,
      "page": 40,
      "source": "Quiz 1 V2 · 2a.1",
      "why": "Only y is updated to 5. The value of x remains 3.",
      "prompt": "For y equal to 8 and x equal to 3, `y -= x;` leaves x equal to 5.",
      "options": [
        "True",
        "False"
      ],
      "answer": "False"
    },
    "T041": {
      "id": "T041",
      "type": "T",
      "chapter": 2,
      "page": 41,
      "source": "Quiz 1 V2 · 1.6",
      "why": "Equality uses ==. Inequality uses !=.",
      "prompt": "The operator `==` checks whether two values are unequal.",
      "options": [
        "True",
        "False"
      ],
      "answer": "False"
    },
    "T042": {
      "id": "T042",
      "type": "T",
      "chapter": 2,
      "page": 41,
      "source": "L4 p.21 · L11 p.8",
      "why": "Postfix supplies the original value, then increments x.",
      "prompt": "If x is initially 4, `int y = x++;` leaves y equal to 4 and x equal to 5.",
      "options": [
        "True",
        "False"
      ],
      "answer": "True"
    },
    "T043": {
      "id": "T043",
      "type": "T",
      "chapter": 2,
      "page": 41,
      "source": "2023 Q2 · 1.2",
      "why": "Prefix increments first, so y receives 5.",
      "prompt": "If x is initially 4, `y = ++x;` assigns 4 to y.",
      "options": [
        "True",
        "False"
      ],
      "answer": "False"
    },
    "T044": {
      "id": "T044",
      "type": "T",
      "chapter": 2,
      "page": 41,
      "source": "L4 pp.22-23",
      "why": "The difference in expression values is irrelevant when the result is discarded.",
      "prompt": "As separate statements, `--x;` and `x--;` both reduce an integer x by one.",
      "options": [
        "True",
        "False"
      ],
      "answer": "True"
    },
    "T045": {
      "id": "T045",
      "type": "T",
      "chapter": 2,
      "page": 41,
      "source": "L11 p.20",
      "why": "The assignment expression supplies its stored value to the output stream.",
      "prompt": "The statement `cout << (x = 6);` assigns 6 to x and prints 6.",
      "options": [
        "True",
        "False"
      ],
      "answer": "True"
    },
    "T046": {
      "id": "T046",
      "type": "T",
      "chapter": 2,
      "page": 41,
      "source": "2023 Q1 · 2.4",
      "why": "Any nonzero integer, including a negative one, converts to true.",
      "prompt": "Only positive integers count as true in the condition of an `if` statement.",
      "options": [
        "True",
        "False"
      ],
      "answer": "False"
    },
    "T047": {
      "id": "T047",
      "type": "T",
      "chapter": 2,
      "page": 41,
      "source": "Exam 1 · 23",
      "why": "Prefix decrement reduces a to 6 before printing.",
      "prompt": "Starting with a equal to 7, `cout << --a;` prints 7.",
      "options": [
        "True",
        "False"
      ],
      "answer": "False"
    },
    "T048": {
      "id": "T048",
      "type": "T",
      "chapter": 2,
      "page": 41,
      "source": "L2 p.41",
      "why": "The equality case is included.",
      "prompt": "For integer x, the test `x <= 5` is true when x equals 5.",
      "options": [
        "True",
        "False"
      ],
      "answer": "True"
    },
    "T049": {
      "id": "T049",
      "type": "T",
      "chapter": 2,
      "page": 41,
      "source": "Quiz 2 V2 · 2.14",
      "why": "Write the exclamation mark first, as in !=.",
      "prompt": "The two characters `=!` form the C++ inequality operator.",
      "options": [
        "True",
        "False"
      ],
      "answer": "False"
    },
    "T050": {
      "id": "T050",
      "type": "T",
      "chapter": 2,
      "page": 41,
      "source": "Final · 4b",
      "why": "Both store one less than the old value of z.",
      "prompt": "For integer z, `z = z - 1;` and `z -= 1;` produce the same updated value.",
      "options": [
        "True",
        "False"
      ],
      "answer": "True"
    },
    "T051": {
      "id": "T051",
      "type": "T",
      "chapter": 3,
      "page": 42,
      "source": "Quiz 2 V1 · 1.1",
      "why": "Logical AND requires both comparisons to succeed.",
      "prompt": "The test `x > y && a < b` is true if just one of the two comparisons is true.",
      "options": [
        "True",
        "False"
      ],
      "answer": "False"
    },
    "T052": {
      "id": "T052",
      "type": "T",
      "chapter": 3,
      "page": 42,
      "source": "Quiz 2 V2 · 1.10",
      "why": "At least one true operand is sufficient.",
      "prompt": "A logical OR is true when both of its operands are true.",
      "options": [
        "True",
        "False"
      ],
      "answer": "True"
    },
    "T053": {
      "id": "T053",
      "type": "T",
      "chapter": 3,
      "page": 42,
      "source": "L4 p.16",
      "why": "The grouping is a || (b && c).",
      "prompt": "In `a || b && c`, the AND expression groups before the OR expression.",
      "options": [
        "True",
        "False"
      ],
      "answer": "True"
    },
    "T054": {
      "id": "T054",
      "type": "T",
      "chapter": 3,
      "page": 42,
      "source": "L4 p.18",
      "why": "Zero converts to false, which negation changes to true.",
      "prompt": "For an integer x equal to zero, `!x` evaluates to false.",
      "options": [
        "True",
        "False"
      ],
      "answer": "False"
    },
    "T055": {
      "id": "T055",
      "type": "T",
      "chapter": 3,
      "page": 42,
      "source": "Sheet 6 p.2",
      "why": "The false left operand determines the result, so the increment is skipped.",
      "prompt": "In `0 && ++x`, x increases by one.",
      "options": [
        "True",
        "False"
      ],
      "answer": "False"
    },
    "T056": {
      "id": "T056",
      "type": "T",
      "chapter": 3,
      "page": 42,
      "source": "Final · 2d",
      "why": "Negating zero gives true. Logical OR skips the right side, so the decrement never runs.",
      "prompt": "With found equal to 0 and count equal to 5, `!found || --count == 0` leaves count at 5.",
      "options": [
        "True",
        "False"
      ],
      "answer": "True"
    },
    "T057": {
      "id": "T057",
      "type": "T",
      "chapter": 3,
      "page": 42,
      "source": "L11 p.10",
      "why": "Only the next statement is controlled unless braces group several statements.",
      "prompt": "Without braces, indentation alone puts two consecutive statements inside one `if` body.",
      "options": [
        "True",
        "False"
      ],
      "answer": "False"
    },
    "T058": {
      "id": "T058",
      "type": "T",
      "chapter": 3,
      "page": 42,
      "source": "Final · 2a",
      "why": "Braces can change which if is eligible.",
      "prompt": "An `else` binds to the nearest unmatched `if` that it can legally follow.",
      "options": [
        "True",
        "False"
      ],
      "answer": "True"
    },
    "T059": {
      "id": "T059",
      "type": "T",
      "chapter": 3,
      "page": 42,
      "source": "Exam 1 · 22",
      "why": "The condition selects exactly one result expression.",
      "prompt": "In `x != y ? ++x : y++`, only one of the two increments is performed.",
      "options": [
        "True",
        "False"
      ],
      "answer": "True"
    },
    "T060": {
      "id": "T060",
      "type": "T",
      "chapter": 3,
      "page": 42,
      "source": "Exam 1 · 25",
      "why": "After the first matching body, the rest of the chain is skipped.",
      "prompt": "When two tests are true in one `if ... else if` chain, both bodies run.",
      "options": [
        "True",
        "False"
      ],
      "answer": "False"
    },
    "T061": {
      "id": "T061",
      "type": "T",
      "chapter": 3,
      "page": 43,
      "source": "Quiz 1 V1 · 1.4",
      "why": "If no case matches and there is no default, execution skips the switch body.",
      "prompt": "Every `switch` statement requires a `default` label.",
      "options": [
        "True",
        "False"
      ],
      "answer": "False"
    },
    "T062": {
      "id": "T062",
      "type": "T",
      "chapter": 3,
      "page": 43,
      "source": "Exam 1 · 24",
      "why": "The character value is compared with the case labels.",
      "prompt": "A character can select a case in a `switch` statement.",
      "options": [
        "True",
        "False"
      ],
      "answer": "True"
    },
    "T063": {
      "id": "T063",
      "type": "T",
      "chapter": 3,
      "page": 43,
      "source": "Exam 1 · 24",
      "why": "After a match, control can fall through to the next case.",
      "prompt": "Execution can reach the body of a second case even when its label does not match.",
      "options": [
        "True",
        "False"
      ],
      "answer": "True"
    },
    "T064": {
      "id": "T064",
      "type": "T",
      "chapter": 3,
      "page": 43,
      "source": "Quiz 1 V2 · 1.5",
      "why": "Reaching the closing brace also leaves the switch.",
      "prompt": "A final `default` block must end with `break;` even if no code follows it in the switch.",
      "options": [
        "True",
        "False"
      ],
      "answer": "False"
    },
    "T065": {
      "id": "T065",
      "type": "T",
      "chapter": 3,
      "page": 43,
      "source": "L4 p.53",
      "why": "It exits the innermost enclosing switch or loop, here the switch.",
      "prompt": "A `break` that exits a switch inside a loop also ends the enclosing loop.",
      "options": [
        "True",
        "False"
      ],
      "answer": "False"
    },
    "T066": {
      "id": "T066",
      "type": "T",
      "chapter": 3,
      "page": 43,
      "source": "L4 p.56",
      "why": "It skips the rest of the current body while preserving the for update.",
      "prompt": "In a for loop with an update, `continue` runs the update before the next test.",
      "options": [
        "True",
        "False"
      ],
      "answer": "True"
    },
    "T067": {
      "id": "T067",
      "type": "T",
      "chapter": 3,
      "page": 43,
      "source": "Quiz 2 V2 · 1.5",
      "why": "Break leaves the loop. Continue skips the rest of one iteration.",
      "prompt": "The `break` statement skips the current iteration and starts the next one.",
      "options": [
        "True",
        "False"
      ],
      "answer": "False"
    },
    "T068": {
      "id": "T068",
      "type": "T",
      "chapter": 3,
      "page": 43,
      "source": "Sheet 6 pp.1-3",
      "why": "Only the inner loop is terminated by that break.",
      "prompt": "A break in the inner loop of two nested loops can leave the outer loop running.",
      "options": [
        "True",
        "False"
      ],
      "answer": "True"
    },
    "T069": {
      "id": "T069",
      "type": "T",
      "chapter": 3,
      "page": 43,
      "source": "Sheet 3 · 20",
      "why": "A matching case can leave the switch before reaching default.",
      "prompt": "The code under `default` always runs when the switch is entered.",
      "options": [
        "True",
        "False"
      ],
      "answer": "False"
    },
    "T070": {
      "id": "T070",
      "type": "T",
      "chapter": 3,
      "page": 43,
      "source": "2023 Q1 · 2.9",
      "why": "They describe ordered actions, choices and repeated actions.",
      "prompt": "Sequence, selection and repetition are three basic forms of control flow.",
      "options": [
        "True",
        "False"
      ],
      "answer": "True"
    },
    "T071": {
      "id": "T071",
      "type": "T",
      "chapter": 4,
      "page": 44,
      "source": "Quiz 2 V1 · 1.9",
      "why": "The first test happens before entry. An initially false condition skips the body.",
      "prompt": "A while loop always executes its body at least once before testing its condition.",
      "options": [
        "True",
        "False"
      ],
      "answer": "False"
    },
    "T072": {
      "id": "T072",
      "type": "T",
      "chapter": 4,
      "page": 44,
      "source": "L5 p.11",
      "why": "Control reaches the body before reaching the test.",
      "prompt": "A do...while loop checks its condition after the first pass through its body.",
      "options": [
        "True",
        "False"
      ],
      "answer": "True"
    },
    "T073": {
      "id": "T073",
      "type": "T",
      "chapter": 4,
      "page": 44,
      "source": "Sheet 5 · 19",
      "why": "That semicolon completes the do...while syntax.",
      "prompt": "A semicolon is required after the final condition in a do...while statement.",
      "options": [
        "True",
        "False"
      ],
      "answer": "True"
    },
    "T074": {
      "id": "T074",
      "type": "T",
      "chapter": 4,
      "page": 44,
      "source": "Quiz 2 V2 · 1.15",
      "why": "Expressions can be omitted. The two separating semicolons remain.",
      "prompt": "All three expressions in the header of a for loop are compulsory.",
      "options": [
        "True",
        "False"
      ],
      "answer": "False"
    },
    "T075": {
      "id": "T075",
      "type": "T",
      "chapter": 4,
      "page": 44,
      "source": "Sheet 4 · 17",
      "why": "The loop can still end through a break or a return.",
      "prompt": "An omitted test in a for loop acts like a true condition.",
      "options": [
        "True",
        "False"
      ],
      "answer": "True"
    },
    "T076": {
      "id": "T076",
      "type": "T",
      "chapter": 4,
      "page": 44,
      "source": "L4 pp.31-45",
      "why": "Initialization runs once, before the first test.",
      "prompt": "In `for (int i = 1; i < 5; i++)`, the initialization runs four times.",
      "options": [
        "True",
        "False"
      ],
      "answer": "False"
    },
    "T077": {
      "id": "T077",
      "type": "T",
      "chapter": 4,
      "page": 44,
      "source": "L5 p.16",
      "why": "The test at 5 is the first failure, after four successful passes.",
      "prompt": "A loop starting at 1, incrementing by 1 and running while `i < 5` tests the value 5.",
      "options": [
        "True",
        "False"
      ],
      "answer": "True"
    },
    "T078": {
      "id": "T078",
      "type": "T",
      "chapter": 4,
      "page": 44,
      "source": "L5 p.27",
      "why": "A decrement of 2 produces the descending sequence.",
      "prompt": "A loop that prints 9, 7, 5, 3 in that order must use a positive update.",
      "options": [
        "True",
        "False"
      ],
      "answer": "False"
    },
    "T079": {
      "id": "T079",
      "type": "T",
      "chapter": 4,
      "page": 44,
      "source": "L5 pp.8-9",
      "why": "The successive values are 3, 9, 27, 81 and 243.",
      "prompt": "Starting at 3 and repeatedly multiplying by 3 until the result exceeds 100 gives 243.",
      "options": [
        "True",
        "False"
      ],
      "answer": "True"
    },
    "T080": {
      "id": "T080",
      "type": "T",
      "chapter": 4,
      "page": 44,
      "source": "L5 p.13",
      "why": "The semicolon is the entire empty body.",
      "prompt": "In `while (i < 5);`, the statement on the next line is the loop body.",
      "options": [
        "True",
        "False"
      ],
      "answer": "False"
    },
    "T081": {
      "id": "T081",
      "type": "T",
      "chapter": 4,
      "page": 45,
      "source": "Sheet 6 p.1",
      "why": "Multiply the four complete groups by five passes per group.",
      "prompt": "If each of four outer iterations completes five inner iterations, the inner body runs 20 times.",
      "options": [
        "True",
        "False"
      ],
      "answer": "True"
    },
    "T082": {
      "id": "T082",
      "type": "T",
      "chapter": 4,
      "page": 45,
      "source": "Sheet 5 · 20",
      "why": "An outer for loop may contain a while loop, or the other way around.",
      "prompt": "Two nested loops must both be for loops or both be while loops.",
      "options": [
        "True",
        "False"
      ],
      "answer": "False"
    },
    "T083": {
      "id": "T083",
      "type": "T",
      "chapter": 4,
      "page": 45,
      "source": "Final · 2e",
      "why": "Control skips the rest of the outer body, including that nested loop.",
      "prompt": "A continue in the outer loop always allows its nested loop below that continue to run.",
      "options": [
        "True",
        "False"
      ],
      "answer": "False"
    },
    "T084": {
      "id": "T084",
      "type": "T",
      "chapter": 4,
      "page": 45,
      "source": "Sheet 6 p.1",
      "why": "These row lengths vary. Add 1 + 2 + 3 rather than multiplying 3 by 3.",
      "prompt": "If the inner loop runs i times for i equal to 1, 2 and 3, it executes six times in total.",
      "options": [
        "True",
        "False"
      ],
      "answer": "True"
    },
    "T085": {
      "id": "T085",
      "type": "T",
      "chapter": 4,
      "page": 45,
      "source": "2023 Q1 · 1.4",
      "why": "Both updates count when predicting the next test.",
      "prompt": "A loop counter can change in both the for header and the body during the same pass.",
      "options": [
        "True",
        "False"
      ],
      "answer": "True"
    },
    "T086": {
      "id": "T086",
      "type": "T",
      "chapter": 4,
      "page": 45,
      "source": "Sheet 5 · 18",
      "why": "Postfix decrement still takes effect when the comparison is false.",
      "prompt": "In `while (count-- > 0)`, a failed test leaves count unchanged.",
      "options": [
        "True",
        "False"
      ],
      "answer": "False"
    },
    "T087": {
      "id": "T087",
      "type": "T",
      "chapter": 4,
      "page": 45,
      "source": "Quiz 1 V1 · 3a.3",
      "why": "Postfix supplies 4 to the remainder operation, then x becomes 3.",
      "prompt": "With x equal to 4, `y %= x--;` uses 3 as the divisor.",
      "options": [
        "True",
        "False"
      ],
      "answer": "False"
    },
    "T088": {
      "id": "T088",
      "type": "T",
      "chapter": 4,
      "page": 45,
      "source": "Quiz 1 V1 · 2a.2",
      "why": "Both traversals include 1, 3, 5, 7 and 9 once each.",
      "prompt": "Adding the odd integers from 10 down to 1 gives the same total as adding them from 1 up to 10.",
      "options": [
        "True",
        "False"
      ],
      "answer": "True"
    },
    "T089": {
      "id": "T089",
      "type": "T",
      "chapter": 4,
      "page": 45,
      "source": "Quiz 2 V1 · 2.13",
      "why": "Four values remain, namely 0, 1, 3 and 4.",
      "prompt": "For i running from 0 to 4, skipping the print at i equal to 2 leaves three values to print.",
      "options": [
        "True",
        "False"
      ],
      "answer": "False"
    },
    "T090": {
      "id": "T090",
      "type": "T",
      "chapter": 4,
      "page": 45,
      "source": "L5 p.35",
      "why": "Resetting the counter lets every inner loop begin from the same value.",
      "prompt": "To print 1 and 2 three times with nested while loops, the inner counter can be reset to 1 on each outer pass.",
      "options": [
        "True",
        "False"
      ],
      "answer": "True"
    },
    "T091": {
      "id": "T091",
      "type": "T",
      "chapter": 5,
      "page": 46,
      "source": "L6 p.19 · Quiz 2 V1, 1.10",
      "why": "Lecture 6, page 19 lists all three. A prototype lets the compiler check calls before it sees the body.",
      "prompt": "A function prototype declares the name, return type and parameter types.",
      "options": [
        "True",
        "False"
      ],
      "answer": "True"
    },
    "T092": {
      "id": "T092",
      "type": "T",
      "chapter": 5,
      "page": 46,
      "source": "L6 p.20",
      "why": "Overloads must differ in their parameter lists.",
      "prompt": "The return type alone distinguishes the signatures of two ordinary C++ functions.",
      "options": [
        "True",
        "False"
      ],
      "answer": "False"
    },
    "T093": {
      "id": "T093",
      "type": "T",
      "chapter": 5,
      "page": 46,
      "source": "L6 p.22",
      "why": "Both declarations describe a function taking no arguments.",
      "prompt": "The declarations `void add();` and `void add(void);` both specify no parameters in C++.",
      "options": [
        "True",
        "False"
      ],
      "answer": "True"
    },
    "T094": {
      "id": "T094",
      "type": "T",
      "chapter": 5,
      "page": 46,
      "source": "Lab 6 p.21",
      "why": "The body follows the header directly. A separate prototype ends with a semicolon.",
      "prompt": "A function definition must place a semicolon between its header and its opening brace.",
      "options": [
        "True",
        "False"
      ],
      "answer": "False"
    },
    "T095": {
      "id": "T095",
      "type": "T",
      "chapter": 5,
      "page": 46,
      "source": "L6 p.4",
      "why": "Each call can supply a new set of arguments.",
      "prompt": "A user-defined function can be written once and called from several places.",
      "options": [
        "True",
        "False"
      ],
      "answer": "True"
    },
    "T096": {
      "id": "T096",
      "type": "T",
      "chapter": 5,
      "page": 46,
      "source": "Quiz 2 V2 · 1.3",
      "why": "The first return reached ends that call.",
      "prompt": "If a function contains two return statements, a single call executes both in sequence.",
      "options": [
        "True",
        "False"
      ],
      "answer": "False"
    },
    "T097": {
      "id": "T097",
      "type": "T",
      "chapter": 5,
      "page": 46,
      "source": "Lab 6 · Ex. 2",
      "why": "Printing is an action. A void function can print without returning a value.",
      "prompt": "A function whose return type is void cannot display a result using `cout`.",
      "options": [
        "True",
        "False"
      ],
      "answer": "False"
    },
    "T098": {
      "id": "T098",
      "type": "T",
      "chapter": 5,
      "page": 46,
      "source": "L6 p.11",
      "why": "C++ evaluates the expression and passes its result to the function.",
      "prompt": "A call to `sqrt` can take an expression such as `c + d * f` as its argument.",
      "options": [
        "True",
        "False"
      ],
      "answer": "True"
    },
    "T099": {
      "id": "T099",
      "type": "T",
      "chapter": 5,
      "page": 46,
      "source": "Quiz 2 V1 · 1.12",
      "why": "The smallest integer at least as large as 5.1 is 6.",
      "prompt": "The value of `ceil(5.1)` is 5.",
      "options": [
        "True",
        "False"
      ],
      "answer": "False"
    },
    "T100": {
      "id": "T100",
      "type": "T",
      "chapter": 5,
      "page": 46,
      "source": "Quiz 2 V2 · 1.11",
      "why": "For example, floor(5.1) gives 5.",
      "prompt": "The function `floor(x)` gives the largest integer value no greater than x.",
      "options": [
        "True",
        "False"
      ],
      "answer": "True"
    },
    "T101": {
      "id": "T101",
      "type": "T",
      "chapter": 5,
      "page": 47,
      "source": "Quiz 2 V2 · 1.6",
      "why": "Defaults apply to trailing parameters.",
      "prompt": "Parameters with default arguments must be the leftmost parameters in the usual function declaration.",
      "options": [
        "True",
        "False"
      ],
      "answer": "False"
    },
    "T102": {
      "id": "T102",
      "type": "T",
      "chapter": 5,
      "page": 47,
      "source": "L7 pp.27-28",
      "why": "No argument is required when all three have defaults.",
      "prompt": "If all three parameters of boxVolume have defaults, the call `boxVolume()` can use all three defaults.",
      "options": [
        "True",
        "False"
      ],
      "answer": "True"
    },
    "T103": {
      "id": "T103",
      "type": "T",
      "chapter": 5,
      "page": 47,
      "source": "L7 p.24",
      "why": "Only omitted arguments use defaults.",
      "prompt": "When a call supplies a value for a parameter, that value takes precedence over its default.",
      "options": [
        "True",
        "False"
      ],
      "answer": "True"
    },
    "T104": {
      "id": "T104",
      "type": "T",
      "chapter": 5,
      "page": 47,
      "source": "L7 p.24",
      "why": "Omissions must come at the end of the argument list.",
      "prompt": "A call can omit a middle argument by leaving a gap between two commas.",
      "options": [
        "True",
        "False"
      ],
      "answer": "False"
    },
    "T105": {
      "id": "T105",
      "type": "T",
      "chapter": 5,
      "page": 47,
      "source": "L7 p.31",
      "why": "The order of the two parameter types differs.",
      "prompt": "The declarations `int f(int, double);` and `int f(double, int);` declare distinct overloads.",
      "options": [
        "True",
        "False"
      ],
      "answer": "True"
    },
    "T106": {
      "id": "T106",
      "type": "T",
      "chapter": 5,
      "page": 47,
      "source": "Sheet 8 · 19",
      "why": "The names can differ without changing the parameter types or their order.",
      "prompt": "Changing only the parameter names creates another overload.",
      "options": [
        "True",
        "False"
      ],
      "answer": "False"
    },
    "T107": {
      "id": "T107",
      "type": "T",
      "chapter": 5,
      "page": 47,
      "source": "Quiz 2 V1 · 1.11",
      "why": "The course term is a recursive function.",
      "prompt": "A function that calls itself directly or indirectly is called an iteration function.",
      "options": [
        "True",
        "False"
      ],
      "answer": "False"
    },
    "T108": {
      "id": "T108",
      "type": "T",
      "chapter": 5,
      "page": 47,
      "source": "L7 p.36",
      "why": "The base case solves a simple input directly.",
      "prompt": "A recursive base case can return a result without making another recursive call.",
      "options": [
        "True",
        "False"
      ],
      "answer": "True"
    },
    "T109": {
      "id": "T109",
      "type": "T",
      "chapter": 5,
      "page": 47,
      "source": "L7 p.37",
      "why": "Use 1 as the base value. A zero factor would erase the product.",
      "prompt": "If a factorial function stops at n = 0, returning 0 there gives the correct product.",
      "options": [
        "True",
        "False"
      ],
      "answer": "False"
    },
    "T110": {
      "id": "T110",
      "type": "T",
      "chapter": 5,
      "page": 47,
      "source": "L7 pp.37-38",
      "why": "Both methods multiply the positive integer factors down to 1.",
      "prompt": "Both a loop and a recursive function can be used to compute a factorial.",
      "options": [
        "True",
        "False"
      ],
      "answer": "True"
    },
    "T111": {
      "id": "T111",
      "type": "T",
      "chapter": 6,
      "page": 48,
      "source": "Quiz 2 V2 · 1.1",
      "why": "The function changes its own copy.",
      "prompt": "Assigning to a plain int parameter passed by value leaves the caller’s integer unchanged.",
      "options": [
        "True",
        "False"
      ],
      "answer": "True"
    },
    "T112": {
      "id": "T112",
      "type": "T",
      "chapter": 6,
      "page": 48,
      "source": "L7 p.18",
      "why": "The ampersand makes n a reference to the original integer.",
      "prompt": "The parameter in `void f(int &n);` is a copy of the caller’s integer.",
      "options": [
        "True",
        "False"
      ],
      "answer": "False"
    },
    "T113": {
      "id": "T113",
      "type": "T",
      "chapter": 6,
      "page": 48,
      "source": "L7 p.19",
      "why": "The reference parameter binds to x without an address operator at the call site.",
      "prompt": "Given `void f(int &n);` and an integer x, the call `f(x);` can modify x.",
      "options": [
        "True",
        "False"
      ],
      "answer": "True"
    },
    "T114": {
      "id": "T114",
      "type": "T",
      "chapter": 6,
      "page": 48,
      "source": "Quiz 2 V2 · 1.7",
      "why": "The initializer selects the object that r will name.",
      "prompt": "A local reference such as `int &r = x;` must be initialized when it is defined.",
      "options": [
        "True",
        "False"
      ],
      "answer": "True"
    },
    "T115": {
      "id": "T115",
      "type": "T",
      "chapter": 6,
      "page": 48,
      "source": "Summary 8 p.1",
      "why": "The assignment copies the value of y into x through r.",
      "prompt": "After `int &r = x;`, the assignment `r = y;` makes r an alias of y instead of x.",
      "options": [
        "True",
        "False"
      ],
      "answer": "False"
    },
    "T116": {
      "id": "T116",
      "type": "T",
      "chapter": 6,
      "page": 48,
      "source": "Lab 7A · Ex. 5",
      "why": "That only swaps local copies. Use references or pointers to update the originals.",
      "prompt": "A swap function can exchange the caller’s two integers by changing only two ordinary int value parameters.",
      "options": [
        "True",
        "False"
      ],
      "answer": "False"
    },
    "T117": {
      "id": "T117",
      "type": "T",
      "chapter": 6,
      "page": 48,
      "source": "L7 p.23",
      "why": "The two names refer to a single integer.",
      "prompt": "After `int x = 2; int &r = x; ++r;`, both x and r have the value 3.",
      "options": [
        "True",
        "False"
      ],
      "answer": "True"
    },
    "T118": {
      "id": "T118",
      "type": "T",
      "chapter": 6,
      "page": 48,
      "source": "Quiz 2 V1 · 1.8",
      "why": "A global variable is declared outside function bodies.",
      "prompt": "An integer variable defined at global scope is local to main.",
      "options": [
        "True",
        "False"
      ],
      "answer": "False"
    },
    "T119": {
      "id": "T119",
      "type": "T",
      "chapter": 6,
      "page": 48,
      "source": "Quiz 2 V2 · 1.9",
      "why": "The leading scope resolution operator selects the global name.",
      "prompt": "When a local x hides a global x, `::x` can access the global variable.",
      "options": [
        "True",
        "False"
      ],
      "answer": "True"
    },
    "T120": {
      "id": "T120",
      "type": "T",
      "chapter": 6,
      "page": 48,
      "source": "L7 p.30",
      "why": "The leading operator looks in global scope, not an enclosing local block.",
      "prompt": "The expression `::x` selects the nearest hidden x in an enclosing local block.",
      "options": [
        "True",
        "False"
      ],
      "answer": "False"
    },
    "T121": {
      "id": "T121",
      "type": "T",
      "chapter": 7,
      "page": 49,
      "source": "L7 p.3",
      "why": "A pointer to an object holds its address. Dereferencing the pointer accesses the object.",
      "prompt": "A pointer to an integer must hold the integer’s numeric value.",
      "options": [
        "True",
        "False"
      ],
      "answer": "False"
    },
    "T122": {
      "id": "T122",
      "type": "T",
      "chapter": 7,
      "page": 49,
      "source": "L7 p.6",
      "why": "Each pointer declarator needs its own star.",
      "prompt": "In `int *p, q;`, only p is a pointer.",
      "options": [
        "True",
        "False"
      ],
      "answer": "True"
    },
    "T123": {
      "id": "T123",
      "type": "T",
      "chapter": 7,
      "page": 49,
      "source": "L7 p.8",
      "why": "The unary address operator produces a pointer to x.",
      "prompt": "For an integer variable x, `&x` supplies its memory address.",
      "options": [
        "True",
        "False"
      ],
      "answer": "True"
    },
    "T124": {
      "id": "T124",
      "type": "T",
      "chapter": 7,
      "page": 49,
      "source": "Quiz 2 V1 · 1.7",
      "why": "An ordinary variable such as int x can be addressed with &x.",
      "prompt": "The address operator can be applied only to constants and arithmetic expressions.",
      "options": [
        "True",
        "False"
      ],
      "answer": "False"
    },
    "T125": {
      "id": "T125",
      "type": "T",
      "chapter": 7,
      "page": 49,
      "source": "L7 p.7",
      "why": "A null pointer designates no integer object.",
      "prompt": "A pointer initialized to `nullptr` points to an integer containing zero.",
      "options": [
        "True",
        "False"
      ],
      "answer": "False"
    },
    "T126": {
      "id": "T126",
      "type": "T",
      "chapter": 7,
      "page": 49,
      "source": "Sheet 9 · 3",
      "why": "Dereferencing p provides access to its target.",
      "prompt": "If p points to an int x initially equal to 5, `*p = 8;` sets x to 8.",
      "options": [
        "True",
        "False"
      ],
      "answer": "True"
    },
    "T127": {
      "id": "T127",
      "type": "T",
      "chapter": 7,
      "page": 49,
      "source": "L7 p.9",
      "why": "It changes the address held in p. The two integers keep their values.",
      "prompt": "When p points to x, the assignment `p = &y;` copies the value of y into x.",
      "options": [
        "True",
        "False"
      ],
      "answer": "False"
    },
    "T128": {
      "id": "T128",
      "type": "T",
      "chapter": 7,
      "page": 49,
      "source": "Summary 9 pp.1-2",
      "why": "A write through either pointer is visible through the other.",
      "prompt": "Two pointers can hold the address of the same integer at the same time.",
      "options": [
        "True",
        "False"
      ],
      "answer": "True"
    },
    "T129": {
      "id": "T129",
      "type": "T",
      "chapter": 7,
      "page": 49,
      "source": "Lab 7A · Ex. 5",
      "why": "Use f(&x) to supply a pointer to x.",
      "prompt": "If x is an int, the call `f(x);` passes its address to `void f(int *p);`.",
      "options": [
        "True",
        "False"
      ],
      "answer": "False"
    },
    "T130": {
      "id": "T130",
      "type": "T",
      "chapter": 7,
      "page": 49,
      "source": "L7 p.7",
      "why": "For example, int *p = &x is valid for an ordinary int x.",
      "prompt": "A pointer may be initialized with the address of an object of the corresponding type.",
      "options": [
        "True",
        "False"
      ],
      "answer": "True"
    },
    "T131": {
      "id": "T131",
      "type": "T",
      "chapter": 8,
      "page": 50,
      "source": "Quiz 2 V2 · 1.4",
      "why": "The first element has index 0.",
      "prompt": "The first element of a built-in C++ array is at index 1.",
      "options": [
        "True",
        "False"
      ],
      "answer": "False"
    },
    "T132": {
      "id": "T132",
      "type": "T",
      "chapter": 8,
      "page": 50,
      "source": "L9 p.6",
      "why": "Consecutive elements are stored next to one another.",
      "prompt": "The elements of an array occupy contiguous memory locations.",
      "options": [
        "True",
        "False"
      ],
      "answer": "True"
    },
    "T133": {
      "id": "T133",
      "type": "T",
      "chapter": 8,
      "page": 50,
      "source": "L9 p.6",
      "why": "All elements have the declared element type.",
      "prompt": "One built-in array of int can have some elements declared as float and others as int.",
      "options": [
        "True",
        "False"
      ],
      "answer": "False"
    },
    "T134": {
      "id": "T134",
      "type": "T",
      "chapter": 8,
      "page": 50,
      "source": "Quiz 2 V1 · 2.1",
      "why": "Index 3 selects the fourth element.",
      "prompt": "Given `int a[] = {1,2,3,4,5};`, the expression `a[3]` gives 4.",
      "options": [
        "True",
        "False"
      ],
      "answer": "True"
    },
    "T135": {
      "id": "T135",
      "type": "T",
      "chapter": 8,
      "page": 50,
      "source": "Lab 8 · Ex. 2",
      "why": "There are 26 values, since zero is also included.",
      "prompt": "An array of 25 integers has room for every even number from 0 through 50 inclusive.",
      "options": [
        "True",
        "False"
      ],
      "answer": "False"
    },
    "T136": {
      "id": "T136",
      "type": "T",
      "chapter": 8,
      "page": 50,
      "source": "L9 p.9",
      "why": "This declaration reserves twelve integer elements.",
      "prompt": "The size in a fixed declaration such as `int a[12];` is a positive integer constant.",
      "options": [
        "True",
        "False"
      ],
      "answer": "True"
    },
    "T137": {
      "id": "T137",
      "type": "T",
      "chapter": 8,
      "page": 50,
      "source": "Lab 8 · Ex. 5",
      "why": "A floating total retains the fractional part of the average.",
      "prompt": "A function can add the elements of a float array and divide the total by the number of elements to obtain the mean.",
      "options": [
        "True",
        "False"
      ],
      "answer": "True"
    },
    "T138": {
      "id": "T138",
      "type": "T",
      "chapter": 8,
      "page": 50,
      "source": "Final · 6",
      "why": "Zero needs to be excluded from both counts. Use a separate test for x < 0.",
      "prompt": "A sign counter that uses `if (x > 0)` and counts every other value as negative correctly handles zero.",
      "options": [
        "True",
        "False"
      ],
      "answer": "False"
    },
    "T139": {
      "id": "T139",
      "type": "T",
      "chapter": 8,
      "page": 50,
      "source": "Lab 8 · Ex. 6",
      "why": "A later position may still contain the key.",
      "prompt": "When searching five unsorted integers, a mismatch at index 0 proves the key is absent.",
      "options": [
        "True",
        "False"
      ],
      "answer": "False"
    },
    "T140": {
      "id": "T140",
      "type": "T",
      "chapter": 8,
      "page": 50,
      "source": "Final · 2c",
      "why": "Postfix increment returns the old element value before increasing it.",
      "prompt": "If `a[2]` is initially 3, `int y = a[2]++;` stores 3 in y and leaves the element equal to 4.",
      "options": [
        "True",
        "False"
      ],
      "answer": "True"
    },
    "T141": {
      "id": "T141",
      "type": "T",
      "chapter": 9,
      "page": 51,
      "source": "L10 p.2",
      "why": "For instance, age can be int while salary is float.",
      "prompt": "A structure can group values of different data types under one type name.",
      "options": [
        "True",
        "False"
      ],
      "answer": "True"
    },
    "T142": {
      "id": "T142",
      "type": "T",
      "chapter": 9,
      "page": 51,
      "source": "Final · 1.2",
      "why": "The C++ keyword is struct.",
      "prompt": "The keyword `structure` introduces a C++ structure definition.",
      "options": [
        "True",
        "False"
      ],
      "answer": "False"
    },
    "T143": {
      "id": "T143",
      "type": "T",
      "chapter": 9,
      "page": 51,
      "source": "Final · 3.4",
      "why": "The closing brace must be followed by a semicolon.",
      "prompt": "A standalone definition beginning with `struct Part {` needs only a closing brace at its end.",
      "options": [
        "True",
        "False"
      ],
      "answer": "False"
    },
    "T144": {
      "id": "T144",
      "type": "T",
      "chapter": 9,
      "page": 51,
      "source": "L10 p.5",
      "why": "Once Person is a type, Person p declares an object of that type.",
      "prompt": "A structure object may be declared separately after its structure type is defined.",
      "options": [
        "True",
        "False"
      ],
      "answer": "True"
    },
    "T145": {
      "id": "T145",
      "type": "T",
      "chapter": 9,
      "page": 51,
      "source": "L10 p.6",
      "why": "The dot selects the named member of p1.",
      "prompt": "If p1 has an integer member age, `p1.age = 50;` stores 50 in that member.",
      "options": [
        "True",
        "False"
      ],
      "answer": "True"
    },
    "T146": {
      "id": "T146",
      "type": "T",
      "chapter": 9,
      "page": 51,
      "source": "Sheet 10 · 11",
      "why": "A structure may contain an object of another structure type.",
      "prompt": "A structure member cannot itself have another complete structure type.",
      "options": [
        "True",
        "False"
      ],
      "answer": "False"
    },
    "T147": {
      "id": "T147",
      "type": "T",
      "chapter": 9,
      "page": 51,
      "source": "Sheet 10 · 18",
      "why": "The structure type can appear as the function’s return type.",
      "prompt": "A function can return a structure by value.",
      "options": [
        "True",
        "False"
      ],
      "answer": "True"
    },
    "T148": {
      "id": "T148",
      "type": "T",
      "chapter": 9,
      "page": 51,
      "source": "Sheet 10 · 20",
      "why": "The two objects have separate integer members.",
      "prompt": "After copying a structure with two integer members, changing one integer in the copy also changes the original.",
      "options": [
        "True",
        "False"
      ],
      "answer": "False"
    },
    "T149": {
      "id": "T149",
      "type": "T",
      "chapter": 9,
      "page": 51,
      "source": "L10 p.3",
      "why": "Each object has its own set of data members.",
      "prompt": "Two Person objects can use the same member name and store different ages.",
      "options": [
        "True",
        "False"
      ],
      "answer": "True"
    },
    "T150": {
      "id": "T150",
      "type": "T",
      "chapter": 9,
      "page": 51,
      "source": "L10 p.6",
      "why": "Use p.age for the member. Square brackets identify an array position.",
      "prompt": "For a Person object p with an int member age, `p[age]` selects that named member.",
      "options": [
        "True",
        "False"
      ],
      "answer": "False"
    },
    "M01": {
      "id": "M01",
      "type": "M",
      "chapter": 1,
      "page": 52,
      "source": "Sheet 1 · 3",
      "why": "A compiler translates the source program into target code before execution.",
      "prompt": "What is the primary function of a compiler?",
      "options": [
        "Execute high-level code directly",
        "Store the compiled program in memory",
        "Interpret assembly code line by line",
        "Translate high-level code into machine code"
      ],
      "answer": "Translate high-level code into machine code",
      "code": ""
    },
    "M02": {
      "id": "M02",
      "type": "M",
      "chapter": 1,
      "page": 52,
      "source": "Sheet 1 · 5",
      "why": "The control unit coordinates the activities of other units. Arithmetic belongs to the ALU.",
      "prompt": "Which option best describes the control unit’s overall role?",
      "options": [
        "Store instructions temporarily",
        "Perform arithmetic and comparisons",
        "Coordinate the activities of other units",
        "Translate assembly into machine code"
      ],
      "answer": "Coordinate the activities of other units",
      "code": ""
    },
    "M03": {
      "id": "M03",
      "type": "M",
      "chapter": 1,
      "page": 52,
      "source": "Sheet 1 · 10",
      "why": "A bit holds one binary digit.",
      "prompt": "What is the smallest unit of data in a computer?",
      "options": [
        "Byte",
        "Field",
        "Bit",
        "Character"
      ],
      "answer": "Bit",
      "code": ""
    },
    "M04": {
      "id": "M04",
      "type": "M",
      "chapter": 1,
      "page": 52,
      "source": "Exam 1 · 3",
      "why": "Portability concerns moving software between platforms. Reusability concerns using existing code again.",
      "prompt": "Which term describes the ability to move a program between different computer platforms?",
      "options": [
        "Maintainability",
        "Portability",
        "Reusability",
        "Readability"
      ],
      "answer": "Portability",
      "code": ""
    },
    "M05": {
      "id": "M05",
      "type": "M",
      "chapter": 1,
      "page": 52,
      "source": "Sheet 1 · 15",
      "why": "Arithmetic and comparisons are ALU operations. The control unit coordinates the work.",
      "prompt": "Which task belongs to the arithmetic and logic unit (ALU)?",
      "options": [
        "Coordinate input and output activities",
        "Execute programs directly",
        "Perform calculations and logical operations",
        "Convert high-level languages into machine code"
      ],
      "answer": "Perform calculations and logical operations",
      "code": ""
    },
    "M06": {
      "id": "M06",
      "type": "M",
      "chapter": 1,
      "page": 53,
      "source": "Sheet 2 · 1",
      "why": "Program execution begins in main, even if another function appears first in the source file.",
      "prompt": "What is the purpose of `main()` in a C++ program?",
      "options": [
        "It is used to perform arithmetic operations",
        "It is the starting point of program execution",
        "It includes preprocessor directives",
        "It stores variables for the program"
      ],
      "answer": "It is the starting point of program execution",
      "code": ""
    },
    "M07": {
      "id": "M07",
      "type": "M",
      "chapter": 1,
      "page": 53,
      "source": "Sheet 2 · 4",
      "why": "Use cout << value for output and cin >> value for input.",
      "prompt": "Which operator inserts a value into an output stream?",
      "options": [
        ">>",
        "==",
        "::",
        "<<"
      ],
      "answer": "<<",
      "code": ""
    },
    "M08": {
      "id": "M08",
      "type": "M",
      "chapter": 1,
      "page": 53,
      "source": "Sheet 2 · 6",
      "why": "It writes a newline and flushes the output stream.",
      "prompt": "What does `std::endl` do?",
      "options": [
        "It inserts double quotes",
        "It inserts a horizontal tab",
        "It terminates the program",
        "It writes a newline and flushes the stream"
      ],
      "answer": "It writes a newline and flushes the stream",
      "code": ""
    },
    "M09": {
      "id": "M09",
      "type": "M",
      "chapter": 2,
      "page": 53,
      "source": "Sheet 2 · 11",
      "why": "Two complete groups of 3 use 6 of the 7 units. The remaining unit gives the result 1.",
      "prompt": "What is the value of `7 % 3` in C++?",
      "options": [
        "2",
        "3",
        "1",
        "0"
      ],
      "answer": "1",
      "code": ""
    },
    "M10": {
      "id": "M10",
      "type": "M",
      "chapter": 1,
      "page": 53,
      "source": "Exam 1 · 20",
      "why": "The underscore is allowed. A leading digit, a hyphen and an embedded space each violate the naming rules.",
      "prompt": "Which of these is a valid C++ identifier?",
      "options": [
        "2value",
        "my-value",
        "my_value",
        "my value"
      ],
      "answer": "my_value",
      "code": ""
    },
    "M11": {
      "id": "M11",
      "type": "M",
      "chapter": 2,
      "page": 54,
      "source": "Sheet 2 · 20",
      "why": "Multiplication gives 12 first. Adding 4 gives 16.",
      "prompt": "What value does sum hold after these statements?",
      "options": [
        "18",
        "14",
        "16",
        "20"
      ],
      "answer": "16",
      "code": "int a = 4, b = 6;\nint sum = a + b * 2;"
    },
    "M12": {
      "id": "M12",
      "type": "M",
      "chapter": 2,
      "page": 54,
      "source": "Exam 1 · 17",
      "why": "Integer division gives a quotient of 3. The remainder 2 is discarded.",
      "prompt": "What does this declaration store in x?",
      "options": [
        "2",
        "3",
        "3.4",
        "4"
      ],
      "answer": "3",
      "code": "int x = 17 / 5;"
    },
    "M13": {
      "id": "M13",
      "type": "M",
      "chapter": 2,
      "page": 54,
      "source": "Sheet 3 · 2",
      "why": "The sum in parentheses is 7. Multiplying by 5 gives 35.",
      "prompt": "What does the following statement sequence print?",
      "options": [
        "25",
        "35",
        "15",
        "Error"
      ],
      "answer": "35",
      "code": "int x = 5;\nstd::cout << x * (x + 2);"
    },
    "M14": {
      "id": "M14",
      "type": "M",
      "chapter": 3,
      "page": 54,
      "source": "Sheet 3 · 9",
      "why": "Reaching another label does not stop execution. A break would leave the switch.",
      "prompt": "What does fall-through mean in a switch statement?",
      "options": [
        "Execution continues into the next case body",
        "A second test selects another label",
        "The switch repeats from the beginning",
        "The program immediately leaves the switch"
      ],
      "answer": "Execution continues into the next case body",
      "code": ""
    },
    "M15": {
      "id": "M15",
      "type": "M",
      "chapter": 3,
      "page": 54,
      "source": "Sheet 3 · 19",
      "why": "Braces group a sequence of statements into a single block.",
      "prompt": "Which description defines a compound statement in C++?",
      "options": [
        "Statements grouped within braces",
        "An expression with two operators",
        "A declaration of two variables",
        "An if with a required else"
      ],
      "answer": "Statements grouped within braces",
      "code": ""
    },
    "M16": {
      "id": "M16",
      "type": "M",
      "chapter": 3,
      "page": 55,
      "source": "Sheet 3 · 20",
      "why": "The default label is the entry point when no case matches.",
      "prompt": "Where does a switch transfer control if no case matches and a default label exists?",
      "options": [
        "To the default label",
        "To the first case",
        "Back to the switch test",
        "To the end of the function"
      ],
      "answer": "To the default label",
      "code": ""
    },
    "M17": {
      "id": "M17",
      "type": "M",
      "chapter": 3,
      "page": 55,
      "source": "Sheet 4 · 5",
      "why": "The expression after the question mark, a, is the second operand.",
      "prompt": "In `test ? a : b`, which operand supplies the result when test is true?",
      "options": [
        "The third operand",
        "The second operand",
        "The first operand",
        "All three operands"
      ],
      "answer": "The second operand",
      "code": ""
    },
    "M18": {
      "id": "M18",
      "type": "M",
      "chapter": 2,
      "page": 55,
      "source": "Sheet 4 · 9",
      "why": "Both operands of + change x without a specified sequence between the two changes. C++ gives no defined numeric result.",
      "prompt": "Which answer correctly describes this expression?",
      "options": [
        "10",
        "Undefined behavior",
        "11",
        "12"
      ],
      "answer": "Undefined behavior",
      "code": "int x = 5;\ncout << ++x + x++;"
    },
    "M19": {
      "id": "M19",
      "type": "M",
      "chapter": 4,
      "page": 55,
      "source": "Sheet 4 · 15",
      "why": "The rest of this pass is skipped. In a for loop, the update still runs.",
      "prompt": "What does `continue` do in a loop?",
      "options": [
        "It skips the rest of the current iteration",
        "It stops the loop completely",
        "It skips all remaining iterations",
        "It exits the program"
      ],
      "answer": "It skips the rest of the current iteration",
      "code": ""
    },
    "M20": {
      "id": "M20",
      "type": "M",
      "chapter": 4,
      "page": 55,
      "source": "Sheet 4 · 18",
      "why": "Each test compares the old i and increments it before the body. The values printed are 1 through 5.",
      "prompt": "What does the loop print?",
      "options": [
        "0 1 2 3 4",
        "1 2 3 4 5 6",
        "1 2 3 4 5",
        "0 1 2 3 4 5"
      ],
      "answer": "1 2 3 4 5",
      "code": "int i = 0;\nwhile (i++ < 5) cout << i << \" \";"
    },
    "M21": {
      "id": "M21",
      "type": "M",
      "chapter": 4,
      "page": 56,
      "source": "Sheet 4 · 25",
      "why": "The loop visits 0 through 4. Only i equal to 3 skips the print.",
      "prompt": "What does the loop print?",
      "options": [
        "0 1 2 3 4",
        "0 1 2 3",
        "1 2 3 4",
        "0 1 2 4"
      ],
      "answer": "0 1 2 4",
      "code": "for (int i = 0; i < 5; ++i) {\n  if (i == 3) continue;\n  cout << i << \" \";\n}"
    },
    "M22": {
      "id": "M22",
      "type": "M",
      "chapter": 4,
      "page": 56,
      "source": "Sheet 5 · 2",
      "why": "The body prints before incrementing. The test fails as soon as i reaches 5.",
      "prompt": "What does this code print?",
      "options": [
        "0 1 2 3 4 5",
        "1 2 3 4",
        "0 1 2 3 4",
        "1 2 3 4 5"
      ],
      "answer": "0 1 2 3 4",
      "code": "int i = 0;\nwhile (i < 5) { cout << i << \" \"; i++; }"
    },
    "M23": {
      "id": "M23",
      "type": "M",
      "chapter": 4,
      "page": 56,
      "source": "Sheet 5 · 10",
      "why": "A while test fits a repetition count that depends on when a condition changes.",
      "prompt": "When is a while loop especially useful?",
      "options": [
        "The number of iterations is unknown in advance",
        "A statement must run exactly once",
        "A single value must be declared",
        "A value must be read exactly once"
      ],
      "answer": "The number of iterations is unknown in advance",
      "code": ""
    },
    "M24": {
      "id": "M24",
      "type": "M",
      "chapter": 4,
      "page": 56,
      "source": "Sheet 5 · 18",
      "why": "Each comparison uses the old count. The body sees the reduced values 2, 1 and 0.",
      "prompt": "What does the loop print?",
      "options": [
        "3 2 1 0",
        "2 1 0",
        "2 1",
        "3 2 1"
      ],
      "answer": "2 1 0",
      "code": "int count = 3;\nwhile (count-- > 0) cout << count << \" \";"
    },
    "M25": {
      "id": "M25",
      "type": "M",
      "chapter": 4,
      "page": 56,
      "source": "Sheet 5 · 19",
      "why": "The semicolon after the closing condition is part of the required syntax.",
      "prompt": "What happens if the final semicolon is omitted from a do...while statement?",
      "options": [
        "It becomes a while loop",
        "The test runs twice",
        "The compiler reports a syntax error",
        "The first pass is skipped"
      ],
      "answer": "The compiler reports a syntax error",
      "code": ""
    },
    "M26": {
      "id": "M26",
      "type": "M",
      "chapter": 5,
      "page": 57,
      "source": "Sheet 7 · 2",
      "why": "It declares the function name, return type and parameter types before a call.",
      "prompt": "What is the purpose of a function prototype?",
      "options": [
        "To define the logic of the function",
        "To declare variables used inside the function",
        "To optimize function execution",
        "To specify how a function can be called"
      ],
      "answer": "To specify how a function can be called",
      "code": ""
    },
    "M27": {
      "id": "M27",
      "type": "M",
      "chapter": 5,
      "page": 57,
      "source": "Sheet 7 · 4",
      "why": "It declares mathematical functions including sqrt, pow and floor.",
      "prompt": "What does the `<cmath>` header primarily provide?",
      "options": [
        "String manipulation functions",
        "Stream input and output",
        "Mathematical functions",
        "Loop control statements"
      ],
      "answer": "Mathematical functions",
      "code": ""
    },
    "M28": {
      "id": "M28",
      "type": "M",
      "chapter": 5,
      "page": 57,
      "source": "Sheet 7 · 8",
      "why": "The squares are 9 and 16. Their sum is 25, whose square root is 5.",
      "prompt": "What is the value of this expression?",
      "options": [
        "5.0",
        "0.0",
        "7.0",
        "25.0"
      ],
      "answer": "5.0",
      "code": "sqrt(pow(3.0, 2.0) + pow(4.0, 2.0))"
    },
    "M29": {
      "id": "M29",
      "type": "M",
      "chapter": 5,
      "page": 57,
      "source": "Sheet 7 · 14",
      "why": "The second argument is the exponent. Three factors of 2 give 8.",
      "prompt": "What is the value of `pow(2.0, 3.0)`?",
      "options": [
        "9.0",
        "4.0",
        "8.0",
        "6.0"
      ],
      "answer": "8.0",
      "code": ""
    },
    "M30": {
      "id": "M30",
      "type": "M",
      "chapter": 5,
      "page": 57,
      "source": "Sheet 7 · 16",
      "why": "The parameter receives a copy. Changing that copy leaves the caller’s integer unchanged.",
      "prompt": "How is an ordinary integer argument passed by value?",
      "options": [
        "No value is passed to the function",
        "The variable itself is passed directly",
        "The actual memory address of the variable is passed",
        "A copy of the variable is passed to the function"
      ],
      "answer": "A copy of the variable is passed to the function",
      "code": ""
    },
    "M31": {
      "id": "M31",
      "type": "M",
      "chapter": 5,
      "page": 58,
      "source": "Sheet 7 · 24",
      "why": "The declaration requires two arguments. It supplies no default for y.",
      "prompt": "With this prototype, why does the following call fail to compile?",
      "options": [
        "It supplies too few arguments",
        "The argument must be a float",
        "The call must supply a return type",
        "A prototype cannot declare two integers"
      ],
      "answer": "It supplies too few arguments",
      "code": "int calculate(int x, int y);\nint main() { calculate(3); }"
    },
    "M32": {
      "id": "M32",
      "type": "M",
      "chapter": 6,
      "page": 58,
      "source": "Sheet 8 · 1",
      "why": "A writable reference gives the function another name for the caller’s integer.",
      "prompt": "Why pass an integer by writable reference?",
      "options": [
        "To keep the caller’s variable fixed",
        "To create an independent local copy",
        "To make the variable constant",
        "To change the caller’s variable directly"
      ],
      "answer": "To change the caller’s variable directly",
      "code": ""
    },
    "M33": {
      "id": "M33",
      "type": "M",
      "chapter": 5,
      "page": 58,
      "source": "Sheet 8 · 7",
      "why": "The calls add 4 + 3 + 2 + 1 and the base case returns zero.",
      "prompt": "What value does `func(4)` return?",
      "options": [
        "15",
        "24",
        "0",
        "10"
      ],
      "answer": "10",
      "code": "int func(int n) {\n  if (n == 0) return 0;\n  return n + func(n - 1);\n}"
    },
    "M34": {
      "id": "M34",
      "type": "M",
      "chapter": 5,
      "page": 58,
      "source": "Sheet 8 · 11",
      "why": "The arguments are 3, 1 and -1. The final call returns zero, so 3 + 1 gives 4.",
      "prompt": "What value does `add(3)` return?",
      "options": [
        "3",
        "9",
        "4",
        "6"
      ],
      "answer": "4",
      "code": "int add(int n) {\n  if (n <= 0) return 0;\n  return n + add(n - 2);\n}"
    },
    "M35": {
      "id": "M35",
      "type": "M",
      "chapter": 5,
      "page": 58,
      "source": "Sheet 8 · 14",
      "why": "Each overload may specify its own defaults. A call must still select a single matching function.",
      "prompt": "Can overloaded functions have different default arguments?",
      "options": [
        "Yes, each can have its own defaults",
        "Yes, only for numeric types",
        "No, they must use the same defaults",
        "No, overloads cannot have defaults"
      ],
      "answer": "Yes, each can have its own defaults",
      "code": ""
    },
    "M36": {
      "id": "M36",
      "type": "M",
      "chapter": 5,
      "page": 59,
      "source": "Sheet 8 · 19",
      "why": "A change in the parameter list can distinguish overloads. Parameter names and return type alone cannot.",
      "prompt": "How does the compiler distinguish ordinary function overloads?",
      "options": [
        "The number, types and order of parameters",
        "Parameter names only",
        "The return type alone",
        "The order of the definitions"
      ],
      "answer": "The number, types and order of parameters",
      "code": ""
    },
    "M37": {
      "id": "M37",
      "type": "M",
      "chapter": 7,
      "page": 59,
      "source": "Sheet 9 · 1",
      "why": "A pointer to int stores an address. Dereferencing it accesses the integer at that address.",
      "prompt": "What can a pointer of type `int *` store directly?",
      "options": [
        "The name of a function",
        "Every element of an array",
        "The address of an integer",
        "A complete structure"
      ],
      "answer": "The address of an integer",
      "code": ""
    },
    "M38": {
      "id": "M38",
      "type": "M",
      "chapter": 7,
      "page": 59,
      "source": "Sheet 9 · 2",
      "why": "The star declares a pointer and &x supplies the address of x.",
      "prompt": "Given `int x = 5;`, which declaration makes ptr point to x?",
      "options": [
        "int ptr = &x;",
        "int *ptr = &x;",
        "int ptr = x;",
        "int *ptr = x;"
      ],
      "answer": "int *ptr = &x;",
      "code": ""
    },
    "M39": {
      "id": "M39",
      "type": "M",
      "chapter": 7,
      "page": 59,
      "source": "Sheet 9 · 3",
      "why": "Dereferencing follows the stored address and gives access to the target integer.",
      "prompt": "If p points to an integer, what does `*p` designate?",
      "options": [
        "The address of p",
        "A new integer variable",
        "The address stored in p",
        "The integer at the stored address"
      ],
      "answer": "The integer at the stored address",
      "code": ""
    },
    "M40": {
      "id": "M40",
      "type": "M",
      "chapter": 7,
      "page": 59,
      "source": "Sheet 9 · 4",
      "why": "The star belongs to the declarator of ptr. Without it, int ptr declares an ordinary integer.",
      "prompt": "Which declaration makes ptr a pointer to an integer?",
      "options": [
        "int ptr;",
        "ptr *int;",
        "*int ptr;",
        "int *ptr;"
      ],
      "answer": "int *ptr;",
      "code": ""
    },
    "M41": {
      "id": "M41",
      "type": "M",
      "chapter": 7,
      "page": 60,
      "source": "Sheet 9 · 5",
      "why": "A null pointer has no target. It does not refer to an integer containing zero.",
      "prompt": "Which statement is true of a pointer initialized to `nullptr`?",
      "options": [
        "It points to a valid integer",
        "It points to no object",
        "It points to a random address",
        "It is automatically dereferenced"
      ],
      "answer": "It points to no object",
      "code": ""
    },
    "M42": {
      "id": "M42",
      "type": "M",
      "chapter": 9,
      "page": 60,
      "source": "Sheet 10 · 1",
      "why": "The type name must follow struct. Placing Person after the closing brace would name an object instead.",
      "prompt": "Which definition creates a structure type named Person? Assume string is available.",
      "options": [
        "struct {string name; int age;} Person;",
        "struct {name: string; age: int;} Person;",
        "struct Person {string name; int age;};",
        "structure Person {string name; int age;};"
      ],
      "answer": "struct Person {string name; int age;};",
      "code": ""
    },
    "M43": {
      "id": "M43",
      "type": "M",
      "chapter": 9,
      "page": 60,
      "source": "Sheet 10 · 2",
      "why": "The dot selects a named member directly from a structure object.",
      "prompt": "Which expression selects `member` from a structure object named `structVariable`?",
      "options": [
        "structVariable::member",
        "structVariable#member",
        "structVariable->member",
        "structVariable.member"
      ],
      "answer": "structVariable.member",
      "code": ""
    },
    "M44": {
      "id": "M44",
      "type": "M",
      "chapter": 9,
      "page": 60,
      "source": "Sheet 10 · 11",
      "why": "A structure member can itself be a structure object.",
      "prompt": "Can one structure contain a member of another complete structure type?",
      "options": [
        "Only if they are statically defined",
        "Yes",
        "Only if they are pointers",
        "No"
      ],
      "answer": "Yes",
      "code": ""
    },
    "M45": {
      "id": "M45",
      "type": "M",
      "chapter": 8,
      "page": 60,
      "source": "Quiz 2 V2 · 2.5",
      "why": "The size follows the array name in square brackets. The declaration reserves indices 0 through 2.",
      "prompt": "Which declaration creates an array of three integers?",
      "options": [
        "array = [1, 2, 3];",
        "int array[3];",
        "array = {1, 2, 3};",
        "int array = {1, 2, 3};"
      ],
      "answer": "int array[3];",
      "code": ""
    },
    "M46": {
      "id": "M46",
      "type": "M",
      "chapter": 9,
      "page": 61,
      "source": "Sheet 10 · 18",
      "why": "The function can declare a structure type as its return type and return an object of that type.",
      "prompt": "Can a C++ function return a structure by value?",
      "options": [
        "No",
        "Only with pointers",
        "Yes",
        "Only with global variables"
      ],
      "answer": "Yes",
      "code": ""
    },
    "M47": {
      "id": "M47",
      "type": "M",
      "chapter": 8,
      "page": 61,
      "source": "L9 p.6",
      "why": "Subtract one from the number of elements because the first index is zero.",
      "prompt": "For the declaration `int num[25];` what is the last valid index?",
      "options": [
        "24",
        "25",
        "1",
        "26"
      ],
      "answer": "24",
      "code": ""
    },
    "M48": {
      "id": "M48",
      "type": "M",
      "chapter": 8,
      "page": 61,
      "source": "Lab 8 · Ex. 6",
      "why": "Compare a[i] with key using ==. A single equals sign assigns rather than compares.",
      "prompt": "Which expression compares element i of array a with the search key for equality?",
      "options": [
        "a[key] == i",
        "a[i] == key",
        "a[i] = key",
        "i == key"
      ],
      "answer": "a[i] == key",
      "code": ""
    },
    "M49": {
      "id": "M49",
      "type": "M",
      "chapter": 2,
      "page": 61,
      "source": "2023 Q2 · 1.2",
      "why": "Postfix assigns the old 4 to y and then raises x to 5. All other choices assign 5 to y.",
      "prompt": "Assume x and y are integers and x starts at 4. Which statement does NOT leave y equal to 5?",
      "options": [
        "y = 5;",
        "y = x++;",
        "y = ++x;",
        "y = x + 1;"
      ],
      "answer": "y = x++;",
      "code": ""
    },
    "M50": {
      "id": "M50",
      "type": "M",
      "chapter": 4,
      "page": 61,
      "source": "2023 Q2 · 1.5",
      "why": "A do...while statement can repeat its body. The other three choices select between actions.",
      "prompt": "Which is a repetition structure?",
      "options": [
        "if",
        "if...else",
        "do...while",
        "switch"
      ],
      "answer": "do...while",
      "code": ""
    }
  },
  "exams": {
    "A": [
      "P01",
      "P02",
      "O021",
      "O010",
      "O011",
      "O031",
      "O037",
      "O051",
      "O063",
      "O071",
      "O088",
      "O091",
      "O101",
      "O106",
      "O113",
      "O116",
      "T002",
      "T017",
      "T024",
      "T031",
      "T045",
      "T051",
      "T068",
      "T071",
      "T086",
      "T094",
      "T104",
      "T114",
      "T122",
      "T132",
      "T149",
      "T006",
      "T027",
      "T060",
      "T097",
      "T139",
      "M01",
      "M06",
      "M09",
      "M14",
      "M19",
      "M26",
      "M30",
      "M37",
      "M42",
      "M47"
    ],
    "B": [
      "P05",
      "P08",
      "O027",
      "O017",
      "O024",
      "O033",
      "O041",
      "O054",
      "O062",
      "O073",
      "O086",
      "O093",
      "O102",
      "O107",
      "O115",
      "O118",
      "T003",
      "T014",
      "T022",
      "T032",
      "T047",
      "T052",
      "T064",
      "T075",
      "T081",
      "T096",
      "T101",
      "T111",
      "T125",
      "T137",
      "T147",
      "T019",
      "T058",
      "T087",
      "T118",
      "T141",
      "M03",
      "M07",
      "M11",
      "M16",
      "M23",
      "M28",
      "M32",
      "M38",
      "M44",
      "M50"
    ],
    "C": [
      "P07",
      "P10",
      "O029",
      "O019",
      "O036",
      "O042",
      "O044",
      "O057",
      "O066",
      "O078",
      "O090",
      "O096",
      "O104",
      "O109",
      "O112",
      "O120",
      "T008",
      "T013",
      "T028",
      "T035",
      "T049",
      "T053",
      "T065",
      "T072",
      "T082",
      "T092",
      "T105",
      "T115",
      "T129",
      "T134",
      "T148",
      "T034",
      "T057",
      "T077",
      "T109",
      "T123",
      "M05",
      "M08",
      "M17",
      "M18",
      "M25",
      "M31",
      "M35",
      "M39",
      "M46",
      "M49"
    ]
  }
};
