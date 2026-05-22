from django.core.management.base import BaseCommand
from core.models import Skill, Project, Certificate, VisitorCount


class Command(BaseCommand):
    help = 'Seed database with Milind Mehta real portfolio data'

    def handle(self, *args, **options):
        Skill.objects.all().delete()
        Project.objects.all().delete()
        Certificate.objects.all().delete()

        # Milind's real skills
        skills_data = [
            ('Python',     'devicon-python-plain',     90, 'backend',  1),
            ('Django',     'devicon-django-plain',     85, 'backend',  2),
            ('HTML',       'devicon-html5-plain',      80, 'frontend', 3),
            ('CSS',        'devicon-css3-plain',       70, 'frontend', 4),
            ('JavaScript', 'devicon-javascript-plain', 80, 'frontend', 5),
            ('MySQL',      'devicon-mysql-plain',      80, 'database', 6),
            ('Git',        'devicon-git-plain',        80, 'tools',    7),
            ('GitHub',     'devicon-github-original',  70, 'tools',    8),
            ('Pandas',     'devicon-pandas-plain',     75, 'backend',  9),
            ('scikit-learn','devicon-python-plain',    72, 'backend',  10),
        ]
        for name, icon, prof, cat, order in skills_data:
            Skill.objects.create(name=name, icon_class=icon, proficiency=prof, category=cat, order=order)

        # Milind's real projects
        projects = [
            {
                'title': 'Healthcare Chatbot Project',
                'description': 'Full-stack healthcare chatbot web application built with Django and MySQL. Features patient query resolution, symptom analysis, and a responsive frontend with HTML, CSS and JavaScript.',
                'technologies': 'HTML, CSS, JavaScript, Django, MySQL',
                'category': 'django',
                'github_url': 'https://github.com/Milinm1708/Healthcare_Chatbot_Project',
                'live_url': '',
                'featured': True, 'order': 1,
            },
            {
                'title': 'Exam App Portal',
                'description': 'Full-featured online exam portal built with Django and MySQL. Supports student registration, exam scheduling, real-time quiz, result tracking and admin dashboard for exam management.',
                'technologies': 'HTML, CSS, JavaScript, Django, MySQL',
                'category': 'django',
                'github_url': 'https://github.com/Milinm1708/Exam_App_Portal',
                'live_url': '',
                'featured': True, 'order': 2,
            },
            {
                'title': 'AI Healthcare Chatbot (NLP)',
                'description': 'AI-based healthcare chatbot using Python and a medical dataset from Hugging Face. Implements dataset-driven response matching with data cleaning and validation for improved accuracy.',
                'technologies': 'Python, NLP, Hugging Face Datasets, Pandas',
                'category': 'aiml',
                'github_url': 'https://github.com/Milinm1708',
                'live_url': '',
                'featured': True, 'order': 3,
            },
            {
                'title': 'Spam Email Classifier',
                'description': 'ML model to classify emails as spam or non-spam using real-world datasets. Used TF-IDF vectorisation with Naive Bayes and SVM. Evaluated using accuracy, precision, and classification metrics.',
                'technologies': 'Python, Pandas, NumPy, SVM, scikit-learn, TF-IDF',
                'category': 'aiml',
                'github_url': 'https://github.com/Milinm1708',
                'live_url': '',
                'featured': False, 'order': 4,
            },
            {
                'title': 'Customer Service Chatbot (NLP)',
                'description': 'Rule-based and NLP-driven customer service chatbot to automate query resolution. Uses TF-IDF vectorisation and cosine similarity-matching to generate contextually relevant responses.',
                'technologies': 'Python, NLP, TF-IDF, Cosine Similarity, Rule-Based Logic',
                'category': 'python',
                'github_url': 'https://github.com/Milinm1708',
                'live_url': '',
                'featured': False, 'order': 5,
            },
        ]
        for p in projects:
            Project.objects.create(**p)

        # Milind's real certificates
        certs = [
            ('Python Full Stack Development Certification', 'Kiran Academy Pvt. Ltd.', '', 1),
            ('SQL Certification', 'Khandesh IIT Pvt. Ltd.', '', 2),
            ('Artificial Intelligence Internship Certificate', 'Codec Technologies', '', 3),
        ]
        for title, platform, url, order in certs:
            Certificate.objects.create(title=title, platform=platform, certificate_url=url, order=order)

        VisitorCount.objects.get_or_create(id=1, defaults={'count': 1})
        self.stdout.write(self.style.SUCCESS(
            f'Seeded: {Skill.objects.count()} skills, {Project.objects.count()} projects, {Certificate.objects.count()} certificates'
        ))
