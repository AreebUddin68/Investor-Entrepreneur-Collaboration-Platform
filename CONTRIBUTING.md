# Contributing to Nexus Backend

## Getting Started

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Follow the code style and conventions
4. Write tests for new features
5. Commit your changes (`git commit -m 'Add AmazingFeature'`)
6. Push to the branch (`git push origin feature/AmazingFeature`)
7. Open a Pull Request

## Code Standards

- Use TypeScript for all new code
- Follow ESLint configuration
- Use async/await over callbacks
- Add JSDoc comments for functions
- Write unit tests for new features
- Keep functions small and focused

## Commit Messages

- Use present tense ("Add feature" not "Added feature")
- Use imperative mood ("Move cursor to..." not "Moves cursor to...")
- Limit first line to 72 characters
- Reference issues and pull requests liberally

## Testing

Before submitting a pull request:
```bash
npm test
npm run lint
npm run build
```

## Documentation

- Update README.md if adding new features
- Add JSDoc comments to functions
- Update API documentation if modifying endpoints

## Report Bugs

Use GitHub Issues with:
- Clear description
- Steps to reproduce
- Expected behavior
- Actual behavior
- Screenshots if applicable
