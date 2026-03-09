import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AuthController } from './auth/auth.controller';
import { BooksController } from './books/books.controller';
import { CategoriesController } from './categories/categories.controller';
import { LibrarianController } from './librarian/librarian.controller';
import { TransactionsController } from './transactions/transactions.controller';
import { UsersController } from './users/users.controller';
import { AuthService } from './auth/auth.service';
import { BooksService } from './books/books.service';
import { CategoriesService } from './categories/categories.service';
import { LibrarianService } from './librarian/librarian.service';
import { TransactionsService } from './transactions/transactions.service';
import { UsersService } from './users/users.service';

@Module({
  imports: [],
  controllers: [AppController, AuthController, BooksController, CategoriesController, LibrarianController, TransactionsController, UsersController],
  providers: [AppService, AuthService, BooksService, CategoriesService, LibrarianService, TransactionsService, UsersService],
})
export class AppModule {}
