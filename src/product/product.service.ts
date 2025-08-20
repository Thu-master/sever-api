import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import {Product} from './entities/product.entity';
import { SupabaseService } from '../supabase/supabase.service';
import {v4 as uuidv4} from 'uuid';
import { single } from 'rxjs';

@Injectable()
export class ProductService {
  async updateProduct(
    id: string,
    updateProductDto: UpdateProductDto,
  ): Promise<Product> {
    let oldProduct = await this.getProductById(id);
    if (!oldProduct) {
      throw new HttpException('Product not found', HttpStatus.NOT_FOUND);
    }
    let newProduct: Product = {
      id: id,
      name: updateProductDto.name || oldProduct.name,
      description: updateProductDto.description || oldProduct.description,
      price: updateProductDto.price || oldProduct.price,
      image: updateProductDto.image || oldProduct.image,
    };
    const { data: updatedProduct, error: updateError } =
      await this.supabaseService
        .getSupabase()
        .from('product')
        .update(newProduct)
        .eq('id', id)
        .select('*')
        .single();
    if (updateError) {
      throw new HttpException('Error updating product', HttpStatus.BAD_REQUEST);
    }
    if (!updatedProduct) {
      throw new HttpException('No product updated', HttpStatus.NOT_FOUND);
    }
    console.log('Product updated successfully:', updatedProduct);
    return updatedProduct as Product;
  }

  constructor(private supabaseService: SupabaseService) {
    // Initialize the product list or fetch from database if needed
    // this.productList = this.supabaseService.getSupabase().from('products').select('*');
  }

  productList: Product[] = [
    {
      id: '1',
      name: 'Product 1',
      description: 'Description for Product 1',
      price: 100,
      image: 'https://example.com/product1.jpg',
    },
    {
      id: '2',
      name: 'Product 2',
      description: 'Description for Product 2',
      price: 200,
      image: 'https://example.com/product2.jpg',
    },
    {
      id: '3',
      name: 'Product 3',
      description: 'Description for Product 3',
      price: 300,
      image: 'https://example.com/product3.jpg',
    },
  ];

  async getAllProducts(): Promise<Product[]> {
    // return this.productList;
    const { data: dataProducts, error: errorProducts } =
      await this.supabaseService.getSupabase()
        .from('product')
        .select('*');
    if (errorProducts) {
      throw new HttpException('errorProducts', HttpStatus.BAD_REQUEST);
    }
    if (!dataProducts) {
      throw new HttpException('No products found', HttpStatus.NOT_FOUND);
    }
    console.log(dataProducts);
    return dataProducts as Product[];
  }

  //paginate
  getAllProductsWithPagination(page: number, limit: number): Product[] {
    const start = (page - 1) * limit;
    const end = start + limit;
    return this.productList.slice(start, end);
  }

  async getProductById(id: string): Promise<Product> {
    // const product = this.productList.find((product) => product.id === id);
    // if (!product) {
    //   throw new Error(`Product with id ${id} not found`);
    // }
    // return product;
    const { data: product, error: productError } = await this.supabaseService
      .getSupabase()
      .from('product')
      .select('*')
      .eq('id', id)
      .single();
    if (productError) {
      throw new HttpException(
        `Error fetching product with id ${id}`,
        HttpStatus.NOT_FOUND,
      );
    }
    if (!product) {
      throw new HttpException(
        `Product with id ${id} not found`,
        HttpStatus.NOT_FOUND,
      );
    }
    console.log(product);
    return product as Product;
  }

  async addProduct(createProductDto: CreateProductDto): Promise<Product[]> {
    let newProduct: Product = {
      // id: createProductDto.id,
      id: uuidv4(),
      name: createProductDto.name,
      description: createProductDto.description,
      price: createProductDto.price,
      image: createProductDto.image,
    };
    console.log(newProduct);
    // this.productList.push(newProduct);
    // return this.getAllProducts()
    // return this.productList;
    const { data: addProduct, error: addProductError } =
      await this.supabaseService
        .getSupabase()
        .from('product')
        .insert(newProduct)
        .select('*')
        .single();
    if (addProductError) {
      throw new HttpException('Error adding product', HttpStatus.BAD_REQUEST);
    }
    if (!addProduct) {
      throw new HttpException('No product added', HttpStatus.NOT_FOUND);
    }
    console.log('Product added successfully:', addProduct);
    return this.getAllProducts();
  }

  async deleteProduct(id: string): Promise<Product[]> {
    //   const productIndex = this.productList.findIndex(product => product.id === id);
    //   if (productIndex === -1) {
    //     throw new Error(`Product with id ${id} not found`);
    //   }
    //   this.productList.splice(productIndex, 1);
    //   return this.getAllProducts();
    // }
    const product = await this.getProductById(id);
    if (!product) {
      throw new HttpException(
        `Product with id ${id} not found`,
        HttpStatus.NOT_FOUND,
      );
    }
    const { error: deleteError } =
      await this.supabaseService
      .getSupabase()
      .from('product')
      .delete()
      .eq('id', id);
    if (deleteError) {
      throw new HttpException(
        `Error deleting product with id ${id}`,
        HttpStatus.NOT_FOUND,
      );
    }
    console.log(`Product with id ${id} deleted successfully`);
    return this.getAllProducts();
  }

  async getAllProductsWithRPC(): Promise<Product> {
    const { data: dataProducts, error: errorProduct } =
      await this.supabaseService
        .getSupabase()
        .rpc('get_all_products');
    if(errorProduct){
    throw new HttpException('Error fetching products', HttpStatus.BAD_REQUEST);}

if (!dataProducts) {
throw new HttpException('No products found', HttpStatus.NOT_FOUND);}
    return dataProducts;
  }


  async getProductByIdWithRPC(id: string): Promise<Product> {
    const { data: product, error: productError } =
      await this.supabaseService
        .getSupabase()
        .rpc('get_product_by_id', { 'p_id': id });
    if (productError) {
      throw new HttpException(
        `Error fetching product with id ${id}`,
        HttpStatus.NOT_FOUND,
      );
    }
    if (!product) {
      throw new HttpException(
        `Product with id ${id} not found`,
        HttpStatus.NOT_FOUND,
      );
    }
    console.log(product);
    return product as Product;
  }

}
