import { NgFor, NgOptimizedImage } from '@angular/common';
import { ChangeDetectionStrategy, Component, signal } from '@angular/core';

type PersonalData = {
  fullName: string;
  career: string;
  semester: string;
  age?: number;
  phone: string;
  email: string;
  city: string;
  country: string;
  github: string;
  linkedin: string;
  about: string;
};

type Education = {
  degree: string;
  institution: string;
  certifications: string[];
};

type Project = {
  name: string;
  description: string;
  technologies: string[];
};

@Component({
  selector: 'app-root',
  imports: [NgOptimizedImage, NgFor],
  templateUrl: './app.html',
  styleUrl: './app.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class App {
  protected readonly personalData = signal<PersonalData>({
    fullName: 'Aldair Angel Chavez Acencio',
    career: 'Analisis de Sistemas',
    semester: 'VI semestre',
    age: 21,
    phone: '+51 916 672 129',
    email: 'aldair.chavez@vallegrande.edu.pe',
    city: 'Yauyos, Lima Provincias',
    country: 'Peru',
    github: 'https://github.com/aldair-angel',
    linkedin: 'https://www.linkedin.com/in/aldair-angel',
    about:
      'Estudiante enfocado en desarrollo web y arquitectura de software. Me interesa crear productos digitales escalables, con interfaces accesibles y procesos de datos eficientes para resolver problemas reales.'
  });

  protected readonly professionalPhrase = signal(
    'Construyendo soluciones web modernas con enfoque en calidad y experiencia de usuario.'
  );

  protected readonly isDarkMode = signal(false);
  protected readonly showExtraInfo = signal(false);

  protected readonly skills = signal(['HTML', 'CSS', 'TypeScript', 'Angular']);

  protected readonly education = signal<Education>({
    degree: 'Carrera de Analisis de Sistemas',
    institution: 'Instituto de Educacion Superior Valle Grande',
    certifications: ['Fundamentos de SQL', 'Curso de Git y GitHub', 'Introduccion a UX/UI']
  });

  protected readonly project = signal<Project>({
    name: 'Sistema de Gestion de Polleria',
    description:
      'Aplicacion para registrar ventas y compras de productos de la polleria Celinda Vargas.',
    technologies: ['Angular', 'SpringBoot', 'Node.js', 'Sql y Oracle']
  });

  protected trackByValue(_: number, item: string): string {
    return item;
  }

  protected toggleMode(): void {
    this.isDarkMode.update((value) => !value);
  }

  protected toggleExtraInfo(): void {
    this.showExtraInfo.update((value) => !value);
  }

  protected rotatePhrase(): void {
    const phrases = [
      'Construyendo soluciones web modernas con enfoque en calidad y experiencia de usuario.',
      'Interesado en backend, bases de datos y optimizacion de procesos de negocio.',
      'Objetivo profesional: aportar en equipos que desarrollen productos digitales de alto impacto.'
    ];
    const currentIndex = phrases.indexOf(this.professionalPhrase());
    const nextIndex = (currentIndex + 1) % phrases.length;
    this.professionalPhrase.set(phrases[nextIndex]);
  }
}
