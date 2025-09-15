
import { PrintedBook } from './models/PrintedBook';
import { EBook } from './models/EBook';
import { Student } from './models/Student';
import { Teacher } from './models/Teacher';
import { LibraryManager } from './services/libraryManager';

const library = new LibraryManager();

const book1 = new PrintedBook('101', 'Atomic Habits', 'James Clear', 'A1');
const book2 = new PrintedBook('102', 'Clean Code', 'Robert C. Martin', 'B3');
const book3 = new EBook('103', 'The Pragmatic Programmer', 'Andy Hunt', 'http://ebooks.com/pragmatic');

library.addBook(book1);
library.addBook(book2);
library.addBook(book3);

const student1 = new Student('s001', 'Thanha');
const teacher1 = new Teacher('t001', 'Ms. Aisha');

library.addUser(student1);
library.addUser(teacher1);


library.listAvailableBooks();

library.borrowBook('s001', '101'); 
library.borrowBook('t001', '102'); 
library.borrowBook('s001', '102'); 

library.listAvailableBooks();
student1.getBorrowedBooks();

library.returnBook('s001', '101'); 
library.listAvailableBooks();
library.listAllUsers();


