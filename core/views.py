from django.shortcuts import render
from django.http import JsonResponse
from django.views.decorators.http import require_POST
from django.views.decorators.csrf import csrf_exempt
import json

from .models import Skill, Project, Certificate, ContactMessage, VisitorCount
from .forms import ContactForm


def home(request):
    """Main portfolio page view."""
    # Increment visitor counter
    visitor, _ = VisitorCount.objects.get_or_create(id=1)
    visitor.count += 1
    visitor.save()

    projects = Project.objects.all()
    skills = Skill.objects.all()
    certificates = Certificate.objects.all()
    contact_form = ContactForm()

    context = {
        'projects': projects,
        'skills': skills,
        'certificates': certificates,
        'contact_form': contact_form,
        'visitor_count': visitor.count,
        'skills_by_category': {
            'frontend': skills.filter(category='frontend'),
            'backend': skills.filter(category='backend'),
            'database': skills.filter(category='database'),
            'tools': skills.filter(category='tools'),
        }
    }
    return render(request, 'core/index.html', context)


@require_POST
def contact_submit(request):
    """Handle contact form submission via AJAX."""
    form = ContactForm(request.POST)
    if form.is_valid():
        form.save()
        return JsonResponse({
            'status': 'success',
            'message': "Thank you! Your message has been sent successfully. I'll get back to you soon!"
        })
    else:
        errors = {field: error[0] for field, error in form.errors.items()}
        return JsonResponse({
            'status': 'error',
            'message': 'Please fix the errors below.',
            'errors': errors
        }, status=400)


def get_projects(request):
    """API endpoint for filtering projects."""
    category = request.GET.get('category', 'all')
    if category == 'all':
        projects = Project.objects.all()
    else:
        projects = Project.objects.filter(category=category)

    data = [{
        'id': p.id,
        'title': p.title,
        'description': p.description,
        'technologies': p.get_tech_list(),
        'category': p.category,
        'github_url': p.github_url or '#',
        'live_url': p.live_url or '#',
        'image': p.image.url if p.image else None,
        'featured': p.featured,
    } for p in projects]

    return JsonResponse({'projects': data})


def custom_404(request, exception):
    return render(request, 'core/404.html', status=404)
