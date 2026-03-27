import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ProductService } from '../../core/services/product-service/product-service';

import { environment } from '../../../enviroments/enviroment';

@Component({
  selector: 'app-addproduct',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './addproduct.html',
  styleUrl: './addproduct.css',
})
export class Addproduct implements OnInit {
  private fb = inject(FormBuilder);
  private productService = inject(ProductService);
  private router = inject(Router);
  private route = inject(ActivatedRoute);

  productForm!: FormGroup;
  selectedFile: File | null = null;
  imagePreview: string | null = null;
  isEditMode = false;
  productId: string | null = null;
  staticURL = environment.staticFilesUrl;

  ngOnInit(): void {
    this.productForm = this.fb.group({
      name: ['', Validators.required],
      desc: ['', Validators.required],
      price: [0, [Validators.required, Validators.min(0)]],
      stock: [0, [Validators.required, Validators.min(0)]],
      slug: ['', Validators.required],
      category: ['men', Validators.required],
    });

    // Auto-generate slug from name
    this.productForm.get('name')?.valueChanges.subscribe(name => {
      if (!this.isEditMode) {
        const slug = name.toLowerCase()
          .replace(/[^\w ]+/g, '')
          .replace(/ +/g, '-');
        this.productForm.get('slug')?.setValue(slug, { emitEvent: false });
      }
    });

    // Check if we are in edit mode
    const slug = this.route.snapshot.paramMap.get('slug');
    if (slug) {
      this.isEditMode = true;
      this.loadProduct(slug);
    }
  }

  loadProduct(slug: string) {
    this.productService.getProductDetails(slug).subscribe({
      next: (res) => {
        const product = res.data;
        this.productId = product._id;
        this.productForm.patchValue({
          name: product.name,
          desc: product.desc,
          price: product.price,
          stock: product.stock,
          slug: product.slug,
          category: product.category || 'men',
        });

        // Set image preview if it exists
        if (product.imgURL) {
          this.imagePreview = product.imgURL.startsWith('http') 
            ? product.imgURL 
            : this.staticURL + product.imgURL;
        }
      },
      error: (err) => console.error('Error loading product', err)
    });
  }

  onFileSelected(event: any) {
    const file = event.target.files[0];
    if (file) {
      this.selectedFile = file;
      const reader = new FileReader();
      reader.onload = () => {
        this.imagePreview = reader.result as string;
      };
      reader.readAsDataURL(file);
    }
  }

  onSubmit() {
    if (this.productForm.invalid) {
      alert('Please fill in all required fields correctly.');
      return;
    }

    const formData = new FormData();
    Object.keys(this.productForm.value).forEach(key => {
      formData.append(key, this.productForm.value[key]);
    });

    if (this.selectedFile) {
      formData.append('img', this.selectedFile);
    }

    if (this.isEditMode) {
      this.productService.updateProduct(this.productId!, formData).subscribe({
        next: () => {
          alert('Product updated successfully');
          this.router.navigate(['/dashboard/product-list']);
        },
        error: (err) => {
          console.error('Error updating product', err);
          alert(err.error?.message || 'Failed to update product. Please try again.');
        }
      });
    } else {
      if (!this.selectedFile) {
        alert('Please select an image');
        return;
      }
      this.productService.addProduct(formData).subscribe({
        next: () => {
          alert('Product added successfully');
          this.router.navigate(['/dashboard/product-list']);
        },
        error: (err) => {
          console.error('Error adding product', err);
          alert(err.error?.message || 'Failed to add product. Ensure the slug is unique and image is valid.');
        }
      });
    }
  }
}
