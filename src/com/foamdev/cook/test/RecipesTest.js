foam.CLASS({
  package: 'com.foamdev.cook.test',
  name: 'RecipesTest',
  extends: 'foam.core.test.Test',

  javaImports: [
    'com.foamdev.cook.*',
    'foam.dao.DAO',
    'foam.lang.X',
    'foam.util.SafetyUtil'
  ],

  methods: [
    {
      name: 'runTest',
      javaCode: `
        var recipes = new Recipes();
        test ( SafetyUtil.isEmpty(recipes.getId()), "ID empty before create");
        recipes = (Recipes) ((DAO) x.get("recipesDAO")).put(recipes);
        test ( ! SafetyUtil.isEmpty(recipes.getId()), "ID set after create");
      `
    }
  ]
});
