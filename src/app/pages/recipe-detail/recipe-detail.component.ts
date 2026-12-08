
import { Component, OnInit, inject, ChangeDetectorRef } from '@angular/core';import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { Recipe } from '../../models/recipe.model';
import { RecipeService } from '../../services/recipe.service';

type RecipeTab = 'detall' | 'ingredients' | 'preparacio';

@Component({
  selector: 'app-recipe-detail',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './recipe-detail.component.html',
  styleUrl: './recipe-detail.component.scss'
})
export class RecipeDetailComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private cdr = inject(ChangeDetectorRef);
  private router = inject(Router);
  private recipeService = inject(RecipeService);

  recipeId = this.route.snapshot.paramMap.get('id');
  recipe: Recipe | null = null;
  loading = true;
  activeTab: RecipeTab = 'detall';

  ngOnInit(): void {
    this.route.queryParamMap.subscribe(params => {
      const tab = params.get('tab');

      if (tab === 'ingredients' || tab === 'preparacio' || tab === 'detall') {
        this.activeTab = tab;
      } else {
        this.activeTab = 'detall';
      }
    });

    this.recipeService.getRecipes().subscribe({
      next: recipes => {
        this.recipe = recipes.find(
          recipe => String(recipe.id) === this.recipeId
        ) ?? null;
        this.loading = false;
        this.cdr.markForCheck();
      },
      error: () => {
        this.loading = false;
      }

    });
  }

  selectTab(tab: RecipeTab): void {
    this.router.navigate([], {
      relativeTo: this.route,
      queryParams: { tab },
      queryParamsHandling: 'merge'
    });
  }
}
