import { registerDecorator, ValidationOptions, ValidationArguments, } from 'class-validator';

// Création d'un décorateur personnalisé qui vérifie qu'une date est dans le passé
export function IsDateInPast(validationOptions?: ValidationOptions) {
    return function (object: Object, propertyName: string) {
        registerDecorator({
            name: 'isDateInPast', // Nom du décorateur
            target: object.constructor, // Cible : la classe où il sera utilisé
            propertyName: propertyName, // Nom de la propriété à valider
            options: validationOptions, // Options passées depuis le DTO (message d'erreur personnalisé, etc.)
            validator: {
                // Fonction qui effectue la validation
                validate(value: any, args: ValidationArguments) {
                    if (!value) return true; // Si pas de valeur fournie, on laisse passer (optionnel)
                    const date = new Date(value); // Convertit la valeur en objet Date
                    const now = new Date(); // Date actuelle
                    return date < now; // Retourne true si la date est dans le passé
                },
                // Message d'erreur par défaut si la validation échoue
                defaultMessage(args: ValidationArguments) {
                    return `${args.property} doit être une date dans le passé`; 
                },
            },
        });
    };
}