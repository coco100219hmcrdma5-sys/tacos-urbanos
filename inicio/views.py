from django.shortcuts import render
def inicio(request):
    return render(request, 'inicio.html')
def menu(request):
    return render(request, 'menu.html')
def taquizas(request):
    return render(request, 'taquizas.html')
def contacto(request):
    return render(request, 'contacto.html')